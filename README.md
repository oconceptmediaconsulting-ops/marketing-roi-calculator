# Marketing ROI Calculator
A transparent, interactive scenario planner for marketing economics. Demonstrates JavaScript calculation logic, form validation, accessible result presentation and unit testing.

## Run
```sh
python3 -m http.server 8000 --bind 127.0.0.1
# Open http://localhost:8000
npm test
```
Node.js 20+ for tests; no dependencies.

## Model
- Expected customers = leads × conversion rate.
- Attributed revenue = expected customers × order value.
- Gross profit = attributed revenue × gross margin.
- Contribution after costs = gross profit minus advertising and other campaign costs.
- ROI = contribution / total campaign costs; ROAS = attributed revenue / ad spend.
- Break-even customers use the ceiling of campaign costs / contribution per customer.

For the fictional default scenario, €3,000 total campaign cost and €7,200 revenue produce €1,680 contribution and 56% campaign ROI at 65% gross margin. Results are scenarios, not real commercial performance or promises. Input tax, lifetime value and attribution uncertainty are not modelled.
