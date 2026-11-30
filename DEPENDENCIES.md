# Dicol Lead Dependency Map

```text
App Routes
├── Authentication Feature
│   ├── Core/Auth
│   ├── Core/API
│   ├── Core/Guards
│   ├── Angular Router
│   └── Angular Reactive Forms
└── Task Feature
    ├── Core/API
    ├── Auth Guard
    ├── Angular Router
    ├── Angular Reactive Forms
    ├── Angular DatePipe
    └── RxJS + Angular Signals
```

## Dependency rules
1. `core` must not depend on feature folders.
2. Features may depend on `core` and `shared`.
3. Cross-feature operations should use application-level services or route data, not direct feature imports.
4. API DTOs stay in feature `models`; transport logic stays in `data-access`.
5. Pages depend on stores/components, not directly on `HttpClient`.
