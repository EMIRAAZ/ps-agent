# Validation Schemas

This directory contains reusable validation schemas for the application.

## Structure

```
validation/
├── commonSchemas.js      # Global reusable validation schemas
├── registerSchema.js     # Registration-specific schemas
└── README.md            # This file
```

## Usage

### Using Global Common Schemas

Import validation schemas from `commonSchemas.js` for use anywhere in the app:

```javascript
import {
  nameRequiredSchema,
  usernameRequiredSchema,
  passwordRequiredSchema,
  emailRequiredSchema,
  mobileNumberOptionalSchema,
  optionalStringSchema,
} from '../validation/commonSchemas';
```

### Available Schemas

#### `nameRequiredSchema`

- **Type**: String (required)
- **Rules**:
  - Minimum 2 characters
  - Only letters, spaces, hyphens (-), and apostrophes (')
- **Examples**:
  - ✅ "John", "Mary Jane", "O'Brien", "Anne-Marie"
  - ❌ "John123", "Test@#$", "A"

#### `usernameRequiredSchema`

- **Type**: String (required)
- **Rules**: Minimum 4 characters
- **Examples**:
  - ✅ "john", "user123", "admin"
  - ❌ "abc", ""

#### `passwordRequiredSchema`

- **Type**: String (required)
- **Rules**: 8-30 characters
- **Examples**:
  - ✅ "Admin@123#", "MyPassword123!"
  - ❌ "short", "verylongpasswordthatexceedsthirtychars"

#### `emailRequiredSchema`

- **Type**: String (required)
- **Rules**: Valid email format
- **Examples**:
  - ✅ "user@example.com", "test.user@domain.co"
  - ❌ "invalid", "user@", "@domain.com"

#### `mobileNumberOptionalSchema`

- **Type**: String (optional)
- **Rules**: Can be empty or contain a mobile number

#### `optionalStringSchema`

- **Type**: String (optional)
- **Rules**: Can be empty, automatically trimmed

## Creating New Schemas

### For App-Wide Use

Add new schemas to `commonSchemas.js`:

```javascript
export const yourNewSchema = Joi.string().min(5).required().messages({
  'string.min': 'Your custom error message',
  'any.required': 'This field is required',
});
```

### For Feature-Specific Use

Create a new file (e.g., `profileSchema.js`) and import from `commonSchemas.js`:

```javascript
import Joi from 'joi';
import { nameRequiredSchema, emailRequiredSchema } from './commonSchemas';

export const profileUpdateSchema = Joi.object({
  name: nameRequiredSchema,
  email: emailRequiredSchema,
  bio: Joi.string().max(500).optional(),
});
```

## Best Practices

1. **Reuse schemas**: Always check `commonSchemas.js` before creating new validation rules
2. **Consistent messages**: Keep error messages user-friendly and consistent
3. **Single source of truth**: Update schemas in `commonSchemas.js` to affect all usages
4. **Document changes**: Update this README when adding new schemas

## Migration Notes

Previously, validation schemas were defined in `registerSchema.js`. They have been moved to `commonSchemas.js` for better reusability. The old exports are maintained for backward compatibility but are deprecated.

**Old (deprecated)**:

```javascript
import { nameRequiredSchema } from './validation/registerSchema';
```

**New (recommended)**:

```javascript
import { nameRequiredSchema } from './validation/commonSchemas';
```
