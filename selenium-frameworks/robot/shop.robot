*** Settings ***
Library           SeleniumLibrary
Test Teardown     Close Browser

*** Test Cases ***
Order A Product
    Log In    demo    secret
    Wait Until Element Is Visible    id:add
    Click Button    id:add
    Click Button    id:checkout
    Element Text Should Be    id:result    Order placed

Wrong Password
    Log In    demo    wrong
    Element Text Should Be    id:error    Wrong password

*** Keywords ***
Log In
    [Arguments]    ${user}    ${password}
    Open Browser    %{SHOP=http://127.0.0.1:8771/}    headlesschrome
    Input Text    id:user    ${user}
    Input Password    id:pw    ${password}
    Click Button    id:go
