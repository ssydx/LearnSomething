# OpenAPI

```shell
# 支持 JSON/YAML 两种格式

Swagger 1.x # 来自 SmartBear
Swagger 2.0 <-> OpenAPI 2.0 # 捐赠 OpenAPI Initiative(OAI)
OpenAPI 3.0.x # 含破坏性变更(字段结构重整)
OpenAPI 3.1.x # 含破坏性变更(对齐 JSON Schema)
OpenAPI 3.2.x # 非破坏性变更

# 标准规范为 OpenAPI Specification(OAS)
major.minor.patch

1.x 未得广泛应用
2.0 基本已经淘汰
3.0.x 兼容范围最广
3.1.x 主流选择推荐
3.2.x 前瞻尝鲜使用

# 本文基于 OpenAPI 3.0.x, 3.1.x/3.2.x 部分将进行说明
```

## 标准字段

### openapi

```yaml
# REQUIRED, string
openapi:
```

### info

```yaml
# REQUIRED, Info Object
info: 
  # REQUIRED, string
  title:
  # REQUIRED, string
  version:
  # 3.2.x, string
  summary:
  # string
  # 可选支持 CommonMark
  description:
  # Contact Object
  contact:
    # string
    name:
    # string
    url:
    # string
    email:
  # License Object
  license:
    # REQUIRED, string
    name:
    # string
    url:
    # 3.1.x, string
    identifier:
  # string
  termsOfService:
```

### externalDocs

```yaml
# External Documentation Object
externalDocs:
  # REQUIRED, string
  url:
  # string
  # 可选支持 CommonMark
  description:
```

### tags

```yaml
# [Tag Object]
tags:
  # REQUIRED, string
- name:
  # 3.2.x, string
  summary:
  # string
  # 可选支持 CommonMark
  description:
  # External Documentation Object
  externalDocs:
  # 3.2.x, string
  parent:
  # 3.2.x, string
  kind:
  # Any
  # 可选支持扩展字段, 似乎其他字段也支持
  <x-*>:
```

### servers

```yaml
# [Server Object]
servers:
  # REQUIRED, string
- url:
  # 3.2.x, string
  name:
  # string
  # 可选支持 CommonMark
  description:
  # Map[string, Server Variable Object]
  variables:
    <variable>:
      # REQUIRED, string
      default:
      # string
      # 可选支持 CommonMark
      description:
      # [string]
      enum:
```

### security

```yaml
# [Security Requirement Object]
security:
  # [string]
- <name>:
```

### paths

```yaml
# REQUIRED, Paths Object
paths: 
  # Path Item Object
  # {} 内标记为动态参数
  <path>:
```

### components

```yaml
# Components Object
components:
  # Map[string, Schema Object | Reference Object]
  schemas:
  # Map[string, Response Object | Reference Object]
  responses:
  # Map[string, Parameter Object | Reference Object]
  parameters:
  # Map[string, Example Object | Reference Object]
  examples:
  # Map[string, Request Body Object | Reference Object]
  requestBodies:
  # Map[string, Header Object | Reference Object]
  headers:
  # Map[string, Security Scheme Object | Reference Object]
  securitySchemes:
  # Map[string, Link Object | Reference Object]
  links:
  # Map[string, Callback Object | Reference Object]
  callbacks:
```

### webhooks

```yaml
# 3.1.x, Paths Object
```

### $self

```yaml
# 3.2.x, string
```

### jsonSchemaDialect

```yaml
# 3.2.x, string
```

## 参考对象

### Path Item Object

```yaml
# string
$ref:
# string
summary:
# string
# 可选支持 CommonMark
description:

# Operation Object
get:
# Operation Object
put:
# Operation Object
post:
# Operation Object
delete:
# Operation Object
options:
# Operation Object
head:
# Operation Object
patch:
# Operation Object
trace:
# 3.2.x, Operation Object
query:

# [Parameter Object | Reference Object]
parameters:
# [Server Object], 见 servers
servers:
# 3.2.x, Map[string, Operation Object]
additionalOperations:
  # Operation Object
  <method>:
```

### Operation Object

```yaml
# string
summary:
# string
# 可选支持 CommonMark
description:

# External Documentation Object, 见 exteralDocs
externalDocs:
# [string]
tags:
# [Server Object], 见 servers
servers:
# [Security Requirement Object], 见 security
security:

# [Parameter Object | Reference Object]
parameters:
# Request Body Object | Reference Object
requestBody:
# Responses Object
responses:

# string
operationId:
# Map[string, Callback Object | Reference Object]
callbacks:
# boolean
deprecated:
```

### Parameter Object

```yaml
# REQUIRED, string
name:
# REQUIRED, string
# query|querystring(3.2.x)|header|path|cookie
in:

# string
# 可选支持 CommonMark
description:
# boolean
required:
# boolean
deprecated:
# boolean
allowEmptyValue:

# string
# matrix|label|form|simple|spaceDelimited|pipeDelimited|deepObject|cookie(3.2.x)
style:
# boolean
explode:
# boolean
allowReserved:
# Schema Object | Reference Object
schema:
# Any
example:
# Map[string, Example Object | Reference Object]
examples:

# Map[string, Media Type Object | ReferenceObject(3.2.x)]
content:
```

### Request Body Object

```yaml
# REQUIRED, Map[string, Media Type Object]
content:
# string
# 可选支持 CommonMark
description:
# boolean
required:
```

### Responses Object

```yaml
# Response Object | Reference Object
default:
# Response Object | Reference Object
<code>:
```

### Response Object

```yaml
# 3.2.x, string
summary:
# REQUIRED, string
# 可选支持 CommonMark
description:
# Map[string, Header Object | Reference Object]
headers:
# Map[string, Media Type Object]
content:
# Map[string, Link Object | Reference Object]
links:
```

### Header Object

```yaml
# string
# 可选支持 CommonMark
description:
# boolean
required:
# boolean
deprecated:
# boolean
allowEmptyValue:

# string
# matrix|label|form|simple|spaceDelimited|pipeDelimited|deepObject|cookie(3.2.x)
style:
# boolean
explode:
# boolean
allowReserved:
# Schema Object | Reference Object
schema:
# Any
example:
# Map[string, Example Object | Reference Object]
examples:

# Map[string, Media Type Object | ReferenceObject(3.2.x)]
content:
```

### Media Type Object

```yaml
# Schema Object | Reference Object
schema:
# Any
example:
# Map[string, Example Object | Reference Object]
examples: 
# Map[string, Encoding Object]
encoding:

# 3.2.x, SchemaObject | ReferenceObject
itemSchema:
# 3.2.x, EncodingPropertyObject[]
prefixEncoding:
# 3.2.x, EncodingPropertyObject
itemEncoding:
```

### Schema Object🔥

```yaml
以下关键字直接取自 JSON Schema 定义，并遵循相同规范：
title
multipleOf
maximum
exclusiveMaximum
minimum
exclusiveMinimum
maxLength
minLength
pattern（该字符串应为合法正则表达式，遵循 Ecma-262 Edition 5.1 正则方言）
maxItems
minItems
uniqueItems
maxProperties
minProperties
required
enum
以下关键字取自 JSON Schema 定义，但其定义已针对 OpenAPI 规范做了调整：
type — 值必须是字符串。不支持通过数组表示多种类型。
allOf — 内联或引用的 schema 必须是 Schema Object，而非标准 JSON Schema。
oneOf — 内联或引用的 schema 必须是 Schema Object，而非标准 JSON Schema。
anyOf — 内联或引用的 schema 必须是 Schema Object，而非标准 JSON Schema。
not — 内联或引用的 schema 必须是 Schema Object，而非标准 JSON Schema。
items — 值必须是对象而非数组。内联或引用的 schema 必须是 Schema Object，而非标准 JSON Schema。当 type 为 "array" 时，items 必须存在。
properties — 属性定义必须是 Schema Object，而非标准 JSON Schema（内联或引用）。
additionalProperties — 值可以是布尔值或对象。内联或引用的 schema 必须是 Schema Object，而非标准 JSON Schema。与 JSON Schema 一致，additionalProperties 默认为 true。
description — 可使用 CommonMark 语法表示富文本。
format — 详见 Data Type Formats。在沿用 JSON Schema 已定义格式的同时，OAS 还提供了一些额外的预定义格式。
default — 默认值表示：当消费者未提供值时，假定该 schema 的值为该默认值。与 JSON Schema 不同，该值必须符合同一层级 Schema Object 定义的类型。例如，若 type 为 "string"，则 default 可以是 "foo"，但不能是 1。
此外，任何可以使用 Schema Object 的地方，都可以用 Reference Object 替代。这允许引用定义而非内联定义。
JSON Schema 规范中未在此处提及的其他关键字严格不受支持。

# 以下字段可用于进一步的 schema 文档说明
# Any
example:
# boolean
deprecated

# boolean
nullable
# boolean
readOnly
# boolean
writeOnly
# Discriminator Object
discriminator
# XML Object
xml

# External Documentation Object
externalDocs
```

### Reference Object

```yaml
# REQUIRED, string
$ref:
# 3.1.x, string
summary:
# 3.1.x, string
# 可选支持 CommonMark
description:
```

### Example Object

```yaml
# string
summary:
# string
# 可选支持 CommonMark
description:
# Any
value:
# string
externalValue:
# 3.2.x, Any
dataValue:
# 3.2.x, string
serializedValue?:
```

### Encoding Object

```yaml
# string
contentType:
# Map[string, Header Object | Reference Object]
headers:

# string
style:
# boolean
explode:
# boolean
allowReserved:

# 3.2.x, EncodingObject
encoding:
# 3.2.x, EncodingPropertyObject[]
prefixEncoding:
# 3.2.x, EncodingPropertyObject
itemEncoding:
```

### Callback Object

```yaml
<name>:
  # Path Item Object
  <path>: 
```

### Link Object

```yaml
# string
operationRef:
# string
operationId:
# Map[string, Any | {expression}]
parameters:
# Any | {expression}
requestBody:

# string
# 可选支持 CommonMark
description:
# Server Object
server:
```

## 示例
