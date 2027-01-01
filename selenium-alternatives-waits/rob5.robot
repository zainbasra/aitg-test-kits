*** Settings ***
Library    Browser    retry_assertions_for=5s
*** Test Cases ***
Order
    New Browser    chromium    headless=True    executablePath=%{CHROME}
    New Page    %{URL}
    Click    id=go
    Get Text    id=state    ==    Order placed
