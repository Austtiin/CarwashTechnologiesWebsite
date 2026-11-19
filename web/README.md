# Frontend telemetry

The browser Application Insights SDK is loaded only after a visitor accepts analytics cookies. It
records page views and route changes; automatic fetch and XHR tracking are disabled.

For Azure Static Web Apps deployments, add the Application Insights connection string as the
`APPLICATIONINSIGHTS_CONNECTION_STRING` GitHub repository secret. The workflow exposes it to the
build as `NEXT_PUBLIC_APPLICATIONINSIGHTS_CONNECTION_STRING`. The value is included in the exported
client bundle, so it must not contain credentials or other secrets.
