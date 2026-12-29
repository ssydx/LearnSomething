# JSON Schema

## Core

```shell
$schema
$id

$comment

$defs
$ref
$dynamicRef
$anchor
$dynamicAnchor

$vocabulary
```

## Applicator

```shell
# 使用范围: Object
# 默认 {}
properties: Object<String, Schema>
# 使用范围: Object
# 默认 {}
additionalProperties : Schema

# 使用范围: Array
# 默认 {}
contains: Schema


# 前者相当于必选参数, 后者相当于剩余参数
# 元组
# 使用范围: Array
# 默认 As if it was set to the (invalid) value: []
prefixItems : Array<Schema>
# 数组
# 使用范围: Array
# false true { type: 'string', maxLength: 10 }
# 默认 {}
items: Schema
```

## Validation

```shell
# 使用范围: Any
# null boolean object array number integer string
# 默认 [ "null", "boolean", "object", "array", "number", "string" ]
type: String | Array<String>
# 使用范围: Any
# 默认 None
enum: Array<Any>
# 使用范围: Any
# 默认 None
const: Any

# 使用范围: String
# 默认 None
maxLength: Integer
# 使用范围: String
# 默认 0
minLength: Integer
# 使用范围: String
# 默认 ".*"
pattern: String
# 使用范围: String
# date-time date time email ipv4 ipv6 uri uuid regex 等
# 默认 None
format: String

# 使用范围: Number
# 默认 None
exclusiveMaximum: Number
# 使用范围: Number
# 默认 None
exclusiveMinimum: Number
# 使用范围: Number
# 默认 None
maximum: Number
# 使用范围: Number
# 默认 None
minimum: Number
# 使用范围: Number
# 默认 1
multipleOf: Number

# 使用范围: Object
required: Array<String>
# 使用范围: Object
# 默认 None
maxProperties: Integer
# 使用范围: Object
# 默认 0
minProperties: Integer
# 使用范围: Object
# 默认 {}
dependentRequired : Object<String, Array<String>>

# 使用范围: Array
# 默认 None
maxItems: Integer
# 使用范围: Array
# 默认 0
minItems: Integer
# 使用范围: Array
# 默认 None
maxContains: Integer
# 使用范围: Array
# 默认 0
minContains: Integer
# 使用范围: Array
# 默认 false
uniqueItems: Boolean
```

## Metadata

```shell
# 使用范围: Any
# 默认 None
title: String
# 使用范围: Any
# 默认 None
description: String
# 使用范围: Any
# 默认 None
default: Any
# 使用范围: Any
# 默认 false
deprecated: Boolean
# 使用范围: Any
# 默认 []
examples: Array<Any>
# 使用范围: Any
# 默认 false
readOnly: Boolean
# 使用范围: Any
# 默认 false
writeOnly: Boolean
```

