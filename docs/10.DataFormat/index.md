# 概览

```shell
# 数据格式是一个泛用名称, 具有文件配置/数据交换等用途

# 数据格式需要解析器将文本序列解析为结构对象
```

## env

```shell
# environment 的缩写
# 开发阶段较常见的配置文件格式之一
```

## ini

```shell
# initialization 的缩写
# 配置领域最古老的配置文件格式之一
# 发源于 DOS 系统

# 没有固定的标准语法, 存在各种扩展语法(有多少应用程序使用 INI, 就有多少种 INI 语法)
# 基本语法(最小子集)一般是 [section_name] 分区 和 key = value (或 key: value)键值对以及 ; (或 #)注释

# Python 下的解析器: configparser
# JS 下的解析器: ini
```

## xml

```shell
# extension markup language 的缩写
# 用于配置文件/数据交换等多种用途
# 以严谨准确著称, 问题是语法繁琐易读性不佳
```

## json

```shell
# javascript object notation 的缩写
# 网页领域最流行的数据交换格式, 也是流行的配置文件格式之一
# 发源于 js 的对象标记法

# 所有现代编程语言几乎都内置对 json 的支持
# 最大缺点是无法写入注释(往往借助键值对写注释, 读取数据时忽略)
```

## yaml

```shell
# YAML Ain't Markup Language 的递归缩写
# 云原生领域最流行的配置文件格式
# 在某种程度上是 json 的超集

# 易读性较好, 问题是解析歧义, 缩进的结构容易写错

# properties 和 yaml/yml 互通, Java Spring 的常见配置文件格式
```

## protobuf

```shell
# Protocol Buffers 的缩写
# 契约先行的数据交换格式, 比 json 更加紧凑高效
```

## toml

```shell
# Tom’s Obvious, Minimal Language 的缩写

# 配置文件格式的新秀, 比 yaml 更无歧义, 更强大
```

### Unix-Like

```shell
# Unix-Like 系统下常见的配置文件后缀(不是具体数据格式)
# xxxrc 例如: .bashrc .npmrc 等(rc 这一缩写来自 CTSS run commands Unix-like 用于系统启动脚本, 后泛化为配置文件后缀)
# .conf .cnf .cfg 都是 configuration 的缩写(注意: config 有时用于配置文件目录)
.conf .cnf .cfg .config .xxxrc
```

