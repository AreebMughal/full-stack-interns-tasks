A library that validates data at runtime using decorators on class properties. It's what turns a plain DTO into a DTO that actually rejects bad input.

When a request comes in, class-validator checks each field against its rules. If any fails → 400 with a clear message.


@IsString() = "this must be a string"
@IsNumber() = "this must be a number"
@Min(0) = "this must be ≥ 0"

When a request comes in, class-validator checks each field against its rules. If any fails → 400 with a clear message.



Enabling It in NestJS
By default, DTOs are not validated. You have to enable it in main.ts:

typescript
import { ValidationPipe } from '@nestjs/common';

app.useGlobalPipes(new ValidationPipe());
One line and every DTO in every controller is now validated. Without it, all your decorators do nothing.