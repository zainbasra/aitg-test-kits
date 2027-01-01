import logging

from locust import HttpUser, between, events, task

# Pass/fail limits per endpoint. Change these to match your own targets.
# Values: 95th percentile in ms, highest allowed share of failed requests.
LIMITS = {
    ("GET", "/products"): (200, 0.01),
    ("GET", "/products/[id]"): (200, 0.01),
    ("POST", "/orders"): (300, 0.01),
}


class ShopUser(HttpUser):
    host = "http://127.0.0.1:4000"
    wait_time = between(0.5, 1.5)

    @task(5)
    def list_products(self):
        self.client.get("/products")

    @task(3)
    def view_product(self):
        # "name" groups the calls, so the report shows one row, not one per id.
        self.client.get("/products/6", name="/products/[id]")

    @task(2)
    def create_order(self):
        order = {"items": [{"id": 6, "qty": 4}]}  # 4 x $25 = $100, free shipping
        with self.client.post("/orders", json=order, catch_response=True) as res:
            if res.status_code != 201:
                res.failure(f"expected 201, got {res.status_code}")
            elif res.json()["total"] != 100:
                res.failure(f"wrong total: {res.json()['total']}")


@events.quitting.add_listener
def check_limits(environment, **_):
    problems = []
    for (method, name), (max_p95, max_fail) in LIMITS.items():
        row = environment.stats.get(name, method)
        if row.num_requests == 0:
            problems.append(f"{method} {name}: no requests were sent")
            continue
        p95 = row.get_response_time_percentile(0.95)
        if p95 > max_p95:
            problems.append(f"{method} {name}: p95 {p95:.0f} ms is over {max_p95} ms")
        if row.fail_ratio > max_fail:
            problems.append(f"{method} {name}: {row.fail_ratio:.2%} failed, limit is {max_fail:.0%}")

    for problem in problems:
        logging.error("LIMIT FAILED: %s", problem)
    if not problems:
        logging.info("All limits passed")
    environment.process_exit_code = 1 if problems else 0
