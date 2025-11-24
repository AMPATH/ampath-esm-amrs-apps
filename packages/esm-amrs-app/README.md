# @ampath/esm-amrs-app

AMRS shell application for hosting clinic dashboard microfrontends.

## Overview

This is a React-based shell application that provides routing and extension slots for mounting other microfrontends.

## Routes

- `/amrs-app` - Main dashboard route
- `/amrs-app/:view?/:subview?` - Dashboard with optional view and subview parameters

## Extension Slots

- `amrs-dashboard-slot` - Main slot for mounting dashboard components

## Development

```bash
yarn start
```

## Building

```bash
yarn build
```

