*** Settings ***
Library    Browser
*** Test Cases ***
Order
    New Browser    chromium    headless=True    executablePath=%{CHROME}
    New Page    %{URL}
    Click    id=go
    Get Text    id=state    ==    Order placed
