# Dynamic API Routing

This application now supports dynamic API routing based on the current domain. The system automatically detects which domain the user is visiting and routes API calls to the appropriate backend.

## How It Works

### 1. Environment Configuration
The `.env` file now contains domain-specific API URLs:

```env
VITE_APP_BASE_URL_PERSPECTIVITY="https://perspectivity.co/server"
VITE_APP_BASE_URL_DRISHTIKON="https://drishtikon.life/server"
VITE_APP_BASE_URL_LOCALHOST="http://localhost:3031"
```

### 2. Domain Detection
The `getDynamicBaseUrl()` function in `src/utils/request/helpers.ts` automatically:
- Detects the current domain (`window.location.hostname`)
- Maps it to the appropriate API endpoint
- Returns the correct base URL for API calls

### 3. Supported Domains
- **perspectivity.co** → Routes to `https://perspectivity.co/server/api`
- **drishtikon.life** → Routes to `https://drishtikon.life/server/api`
- **localhost** → Routes to `http://localhost:3031/api`

### 4. Automatic Routing
All API calls made through the `apiService` function will automatically use the correct endpoint based on the current domain. No code changes are needed in components.

## Usage Examples

### Making API Calls
```typescript
import { apiService } from "@/utils/request";

// This will automatically route to the correct API based on current domain
const response = await apiService({
  method: "get",
  url: "/featured-article"
});
```

### Getting Domain Info
```typescript
import { getCurrentDomain, getDomainConfig } from "@/utils/shared";

// Get current domain
const domain = getCurrentDomain(); // 'perspectivity.co' | 'drishtikon.life' | 'localhost'

// Get domain-specific configuration
const config = getDomainConfig();
console.log(config.name); // 'Perspectivity' | 'Drishtikon' | 'Development'
console.log(config.apiUrl); // The API URL for current domain
```

## Benefits

1. **Single Codebase**: One frontend serves multiple domains
2. **Automatic Routing**: No manual configuration needed
3. **Environment Flexibility**: Easy to add new domains
4. **Development Friendly**: Localhost automatically detected
5. **Maintainable**: Centralized domain logic

## Debugging

The app logs domain information to the console on startup:
```
🌐 Domain Info: {
  hostname: "drishtikon.life",
  domain: "drishtikon.life",
  config: {
    name: "Drishtikon",
    apiUrl: "https://drishtikon.life/server",
    theme: "drishtikon"
  }
}
```

## Adding New Domains

To add a new domain:

1. Add the environment variable in `.env`:
   ```env
   VITE_APP_BASE_URL_NEWDOMAIN="https://newdomain.com/server"
   ```

2. Update the domain configuration in `src/utils/shared/domain-utils.ts`:
   ```typescript
   const configs = {
     // ... existing configs
     'newdomain.com': {
       name: 'New Domain',
       apiUrl: import.meta.env.VITE_APP_BASE_URL_NEWDOMAIN,
       theme: 'newdomain'
     }
   };
   ```

3. Update the nginx configuration to handle the new domain.

That's it! The system will automatically handle routing for the new domain.