# Git

```shell

```

## 基础用法

```shell
git init
git add .
git status
git commit -m 'this is message'
git log

# 克隆
git clone https://github.com/modelcontextprotocol/typescript-sdk.git
git clone git@github.com:modelcontextprotocol/java-sdk.git

# 添加远程目标
git remote add origin https://github.com/ssydx/Test-Github.git
# 拉取 origin/master 到 当前分支
git pull origin master
# 推送 当前分支 到 origin/master
git push origin master
# 关联 orgin/master 到本地 master, 后续在 master 推拉无需显式指定
git branch --set-upstream-to=origin/master master
```

## 文件状态

```shell
工作区(Working area): 项目目录
暂存区(Staged): 临时保存
仓库区(Repository): 分为本地仓库和远程仓库

# 未提交(绿色, 未 git commit)
# 新增(A)/删除(D)/修改(M)/Copied(复制)/重命名(R)
Changes to be committed:
  (use "git restore --staged <file>..." to unstage)
        deleted:    deleted.txt
        modified:   modified.txt
        new file:   new_file.txt
        renamed:    old.txt -> new.txt
# 未暂存已跟踪(红色, 未 git add)
# 删除(D)/修改(M)
Changes not staged for commit:
  (use "git add/rm <file>..." to update what will be committed)
  (use "git restore <file>..." to discard changes in working directory)
        deleted:    deleted.txt
        modified:   modified.txt
# 未暂存未跟踪(??, 未 git add)
Untracked files:
  (use "git add <file>..." to include in what will be committed)
        untracked.txt
```

## 配置文件

```shell
# 系统级 --system
Unix: /etc/gitconfig
Window: C:\ProgramData\Git\config # 仅限 Git > 2.x
C:\Documents and Settings\All Users\Application Data\Git\config 
# 全局级 --global
Unix: ~/.gitconfig 或 ~/.config/git/config
Window: C:\Users\$USER\.gitconfig 
# 本地级 --local
.git/config
```

## 数据文件

### .git/

```shell
.git/ # 仓库的数据信息
  hooks/
  info/
  objects/
  refs/
  config # 本地级配置
  description
  HEAD
```

### .gitignore

```shell
忽略文件
注意编码格式必须为utf-8
```

## 命令选项(Cli)

### git

```shell
git -v | --version
git -h | --help
```

### git init

```shell
# 创建一个本地仓库
git init [<options>] [--] [<directory>]
options
    -q, --[no-]quiet
    -b, --[no-]initial-branch <name>
    --[no-]bare
    --[no-]template <template-directory>
    --[no-]separate-git-dir <gitdir>
    --[no-]object-format <hash>
    --[no-]ref-format <format>
    --shared[=<permissions>]
```

### git clone

```shell
# 克隆一个远端仓库
git clone [<options>] [--] <repo> [<dir>]

usage: git clone [<options>] [--] <repo> [<dir>]

    -v, --[no-]verbose    be more verbose
    -q, --[no-]quiet      be more quiet
    --[no-]progress       force progress reporting
    --[no-]reject-shallow don't clone shallow repository
    -n, --no-checkout     don't create a checkout
    --checkout            opposite of --no-checkout
    --[no-]bare           create a bare repository
    --[no-]mirror         create a mirror repository (implies --bare)
    -l, --[no-]local      to clone from a local repository
    --no-hardlinks        don't use local hardlinks, always copy
    --hardlinks           opposite of --no-hardlinks
    -s, --[no-]shared     setup as shared repository
    --[no-]recurse-submodules[=<pathspec>]
                          initialize submodules in the clone
    --[no-]recursive[=<pathspec>]
                          alias of --recurse-submodules
    -j, --[no-]jobs <n>   number of submodules cloned in parallel
    --[no-]template <template-directory>
                          directory from which templates will be used
    --[no-]reference <repo>
                          reference repository
    --[no-]reference-if-able <repo>
                          reference repository
    --[no-]dissociate     use --reference only while cloning
    -o, --[no-]origin <name>
                          use <name> instead of 'origin' to track upstream
    -b, --[no-]branch <branch>
                          checkout <branch> instead of the remote's HEAD
    --[no-]revision <rev> clone single revision <rev> and check out
    -u, --[no-]upload-pack <path>
                          path to git-upload-pack on the remote
    --[no-]depth <depth>  create a shallow clone of that depth
    --[no-]shallow-since <time>
                          create a shallow clone since a specific time
    --[no-]shallow-exclude <ref>
                          deepen history of shallow clone, excluding ref
    --[no-]single-branch  clone only one branch, HEAD or --branch
    --[no-]tags           clone tags, and make later fetches not to follow them
    --[no-]shallow-submodules
                          any cloned submodules will be shallow
    --[no-]separate-git-dir <gitdir>
                          separate git dir from working tree
    --[no-]ref-format <format>
                          specify the reference format to use
    -c, --[no-]config <key=value>
                          set config inside the new repository
    --[no-]server-option <server-specific>
                          option to transmit
    -4, --ipv4            use IPv4 addresses only
    -6, --ipv6            use IPv6 addresses only
    --[no-]filter <args>  object filtering
    --[no-]also-filter-submodules
                          apply partial clone filters to submodules
    --[no-]remote-submodules
                          any cloned submodules will use their remote-tracking branch
    --[no-]sparse         initialize sparse-checkout file to include only files at root
    --[no-]bundle-uri <uri>
                          a URI for downloading bundles before fetching from origin remote
```

### git add

```shell
# 提交到暂存区
usage: git add [<options>] [--] <pathspec>...

options
    -A, --[no-]all # 如今不使用该选项也会包含 新增/删除 的文件
    -n, --[no-]dry-run
    -u, --[no-]update
    -f, --[no-]force
    -v, --[no-]verbose
    -e, --[no-]edit
    -i, --[no-]interactive
    -p, --[no-]patch
    --[no-]auto-advance
    -U, --unified <n>
    --inter-hunk-context <n>
    --[no-]renormalize # implies -u
    -N, --[no-]intent-to-add
    --[no-]ignore-removal # --no-all
    --[no-]refresh
    --[no-]ignore-errors
    --[no-]ignore-missing
    --[no-]sparse
    --[no-]chmod (+|-)x
    --[no-]pathspec-from-file <file>
    --[no-]pathspec-file-nul
```

### git commit

```shell
# 提交到仓库区
git commit [<options>] [--] [<pathspec>...]

options
    -q, --[no-]quiet
    -v, --[no-]verbose
    # 提交信息相关
    -F, --[no-]file <file>
    -m, --[no-]message <message>
    --[no-]author <author>
    --[no-]date <date>
    -c, --[no-]reedit-message <commit>
    -C, --[no-]reuse-message <commit>
    --[no-]fixup [(amend|reword):]commit
    --[no-]squash <commit>
    --[no-]trailer <trailer>
    --[no-]reset-author   # used with -C/-c/--amend
    -s, --[no-]signoff
    -t, --[no-]template <file>
    -e, --[no-]edit
    --[no-]cleanup <mode>
    --[no-]status
    -S, --[no-]gpg-sign[=<key-id>]
    # 提交内容相关
Commit contents options
    --[no-]dry-run
    --[no-]long # default
    --[no-]short
    --[no-]branch
    --[no-]ahead-behind
    --[no-]porcelain
    -z, --[no-]null
    -a, --[no-]all
    -i, --[no-]include
    --[no-]interactive
    -p, --[no-]patch
    -o, --[no-]only
    -U, --unified <n>
    --inter-hunk-context <n>
    -n, --no-verify
    --verify
    --[no-]amend
    --no-post-rewrite
    --post-rewrite
    -u, --[no-]untracked-files[=<mode>] # all(Default)|normal|no
    --[no-]pathspec-from-file <file>
    --[no-]pathspec-file-nul
```

### git status

```shell
# 查看文件状态
usage: git status [<options>] [--] [<pathspec>...]

options
    --[no-]long # default
    -v, --[no-]verbose
    -s, --[no-]short
    -b, --[no-]branch
    -z, --[no-]null
    --[no-]show-stash
    --[no-]ahead-behind
    --no-renames
    --renames
    -u, --[no-]untracked-files[=<mode>] # all(Default)|normal|no
    --[no-]ignored[=<mode>] # traditional(Default)|matching|no
    --[no-]ignore-submodules[=<when>] # all(Default)|dirty|untracked
    --[no-]porcelain[=<version>]
    --[no-]column[=<style>]
    -M, --find-renames[=<n>]
```

### git log

```shell
# 查看提交历史
git log [<options>] [<revision-range>] [--] [<path>...]

options
    -q, --[no-]quiet
    --[no-]source
    --[no-]use-mailmap
    --[no-]mailmap
    --clear-decorations
    --[no-]decorate-refs <pattern>
    --[no-]decorate-refs-exclude <pattern>
    --[no-]decorate[=<mode>] # short(Default)|full|auto|no
    -L <range:file>
    
    --oneline
    --graph
```

### git push

```shell
git push [<options>] [<repository> [<refspec>...]]
options
    -n, --[no-]dry-run
    -v, --[no-]verbose
    -q, --[no-]quiet
    --[no-]repo <repository>
    --[no-]all
    --[no-]branches # --all
    --[no-]mirror
    -d, --[no-]delete
    --[no-]tags
    --[no-]porcelain
    -f, --[no-]force
    --[no-]force-with-lease[=<refname>:<expect>]
    --[no-]force-if-includes
    --[no-]recurse-submodules (check|on-demand|no)
    --[no-]thin
    --[no-]receive-pack <receive-pack>
    --[no-]exec <receive-pack>
    -u, --[no-]set-upstream
    --[no-]progress
    --[no-]prune
    --no-verify
    --verify
    --[no-]follow-tags
    --[no-]signed[=(yes|no|if-asked)]
    --[no-]atomic
    -o, --[no-]push-option <server-specific>
    -4, --ipv4
    -6, --ipv6
```

### git pull

```shell
git pull [<options>] [<repository> [<refspec>...]]
options
    -v, --[no-]verbose
    -q, --[no-]quiet
    --[no-]progress
    --[no-]recurse-submodules[=<on-demand>]
    # 合并相关
    -r, --[no-]rebase[=(false|true|merges|interactive)]
                          incorporate changes by rebasing rather than merging
    -n                    do not show a diffstat at the end of the merge
    --[no-]stat           show a diffstat at the end of the merge
    --[no-]compact-summary
                          show a compact-summary at the end of the merge
    --[no-]log[=<n>]      add (at most <n>) entries from shortlog to merge commit message
    --[no-]signoff[=...]  add a Signed-off-by trailer
    --[no-]squash         create a single commit instead of doing a merge
    --[no-]commit         perform a commit if the merge succeeds (default)
    --[no-]edit           edit message before committing
    --[no-]cleanup <mode> how to strip spaces and #comments from message
    --[no-]ff             allow fast-forward
    --ff-only             abort if fast-forward is not possible
    --[no-]verify         control use of pre-merge-commit and commit-msg hooks
    --[no-]verify-signatures
                          verify that the named commit has a valid GPG signature
    --[no-]autostash      automatically stash/stash pop before and after
    -s, --[no-]strategy <strategy>
                          merge strategy to use
    -X, --[no-]strategy-option <option=value>
                          option for selected merge strategy
    -S, --[no-]gpg-sign[=<key-id>]
                          GPG sign commit
    --[no-]allow-unrelated-histories
                          allow merging unrelated histories

    # 获取相关
    --[no-]all            fetch from all remotes
    -a, --[no-]append     append to .git/FETCH_HEAD instead of overwriting
    --[no-]upload-pack <path>
                          path to upload pack on remote end
    -f, --[no-]force      force overwrite of local branch
    -t, --[no-]tags       fetch all tags and associated objects
    -p, --[no-]prune      prune remote-tracking branches no longer on remote
    -j, --[no-]jobs[=<n>] number of submodules pulled in parallel
    --[no-]dry-run        dry run
    -k, --[no-]keep       keep downloaded pack
    --[no-]depth <depth>  deepen history of shallow clone
    --[no-]shallow-since <time>
                          deepen history of shallow repository based on time
    --[no-]shallow-exclude <ref>
                          deepen history of shallow clone, excluding ref
    --[no-]deepen <n>     deepen history of shallow clone
    --unshallow           convert to a complete repository
    --[no-]update-shallow accept refs that update .git/shallow
    --refmap <refmap>     specify fetch refmap
    -o, --[no-]server-option <server-specific>
                          option to transmit
    -4, --[no-]ipv4       use IPv4 addresses only
    -6, --[no-]ipv6       use IPv6 addresses only
    --[no-]negotiation-restrict <revision>
                          report that we have only objects reachable from this object
    --[no-]negotiation-tip <revision>
                          alias of --negotiation-restrict
    --[no-]negotiation-include <revision>
                          ensure this ref is always sent as a negotiation have
    --[no-]show-forced-updates
                          check for forced-updates on all updated branches
    --[no-]set-upstream   set upstream for git pull/fetch
```

### git branch

```shell
usage: git branch [<options>] [-r | -a] [--merged] [--no-merged]
   or: git branch [<options>] [-f] [--recurse-submodules] <branch-name> [<start-point>]
   or: git branch [<options>] [-l] [<pattern>...]
   or: git branch [<options>] [-r] (-d | -D) <branch-name>...
   or: git branch [<options>] (-m | -M) [<old-branch>] <new-branch>
   or: git branch [<options>] (-c | -C) [<old-branch>] <new-branch>
   or: git branch [<options>] [-r | -a] [--points-at]
   or: git branch [<options>] [-r | -a] [--format]

Generic options
    -v, --[no-]verbose    show hash and subject, give twice for upstream branch
    -q, --[no-]quiet      suppress informational messages
    -t, --[no-]track[=(direct|inherit)]
                          set branch tracking configuration
    -u, --[no-]set-upstream-to <upstream>
                          change the upstream info
    --[no-]unset-upstream unset the upstream info
    --[no-]color[=<when>] use colored output
    -r, --remotes         act on remote-tracking branches
    --contains <commit>   print only branches that contain the commit
    --no-contains <commit>
                          print only branches that don't contain the commit
    --[no-]abbrev[=<n>]   use <n> digits to display object names

Specific git-branch actions:
    -a, --all             list both remote-tracking and local branches
    -d, --[no-]delete     delete fully merged branch
    -D                    delete branch (even if not merged)
    -m, --[no-]move       move/rename a branch and its reflog
    -M                    move/rename a branch, even if target exists
    --[no-]omit-empty     do not output a newline after empty formatted refs
    -c, --[no-]copy       copy a branch and its reflog
    -C                    copy a branch, even if target exists
    -l, --[no-]list       list branch names
    --[no-]show-current   show current branch name
    --[no-]create-reflog  create the branch's reflog
    --[no-]edit-description
                          edit the description for the branch
    -f, --[no-]force      force creation, move/rename, deletion
    --merged <commit>     print only branches that are merged
    --no-merged <commit>  print only branches that are not merged
    --[no-]column[=<style>]
                          list branches in columns
    --[no-]sort <key>     field name to sort on
    --[no-]points-at <object>
                          print only branches of the object
    -i, --[no-]ignore-case
                          sorting and filtering are case insensitive
    --[no-]recurse-submodules
                          recurse through submodules
    --[no-]format <format>
                          format to use for the output
```

### git switch

### git reset

```shell
# 撤销暂存区的修改?
reset --hard|mixed|soft 版本号
｜ 版本回退
    soft
    ｜ 回退但保留工作区和暂存区的所有修改内容
    hard
    ｜ 回退且删除工作区和暂存区的所有修改内容
    mixed
    ｜ 回退且只保留工作区内容删除暂存区内容
```

### git diff

```shell
diff
    HEAD
    ｜ 比较工作区和版本库的差异
    --cached
    ｜ 比较暂存区和版本库的差异
    版本1 版本2
    ｜ 比较两个版本的差异
    HEAD 版本1
    ｜ 最新版本与指定版本
    HEAD HEAD~
    ｜ 最新版本与上一版本
    HEAD HEAD~2
    ｜ 最新版本与上上一版本
    HEAD HEAD^
    ｜ 最新版本与上一版本
    版本1 版本2 file.suffix
    ｜ 查看指定版本指定文件的差异
    分支1 分支2
    ｜ 比较指定分支
```

### git merge

### git config

```shell
usage: git config list [<file-option>] [<display-option>] [--includes]
   or: git config get [<file-option>] [<display-option>] [--includes] [--all] [--regexp] [--value=<pattern>] [--fixed-value] [--default=<default>] [--url=<url>] <name>
   or: git config set [<file-option>] [--type=<type>] [--all] [--value=<pattern>] [--fixed-value] <name> <value>
   or: git config unset [<file-option>] [--all] [--value=<pattern>] [--fixed-value] <name>
   or: git config rename-section [<file-option>] <old-name> <new-name>
   or: git config remove-section [<file-option>] <name>
   or: git config edit [<file-option>]
   or: git config [<file-option>] --get-colorbool <name> [<stdout-is-tty>]

file-option
   --list
   --system
   --global
   --local


user.name
user.email
core.editor
credential.helper store

# git config --global alias.loggraph 'log --oneline --graph --decorate --all'
```

### git remote

```shell
usage: git remote [-v | --verbose]
   or: git remote add [-t <branch>] [-m <master>] [-f] [--tags | --no-tags] [--mirror=<fetch|push>] <name> <url>
   or: git remote rename [--[no-]progress] <old> <new>
   or: git remote remove <name>
   or: git remote set-head <name> (-a | --auto | -d | --delete | <branch>)
   or: git remote [-v | --verbose] show [-n] <name>
   or: git remote prune [-n | --dry-run] <name>
   or: git remote [-v | --verbose] update [-p | --prune] [(<group> | <remote>)...]
   or: git remote set-branches [--add] <name> <branch>...
   or: git remote get-url [--push] [--all] <name>
   or: git remote set-url [--push] <name> <newurl> [<oldurl>]
   or: git remote set-url --add <name> <newurl>
   or: git remote set-url --delete <name> <url>

    -v, --[no-]verbose    be verbose; must be placed before a subcommand
```

### git ...

```shell
git mv
git rm # 同时删除暂存区和工作区的文件?
git restore # 撤销工作区的修改?

git bisect
git grep
git show
git ls-files
git reflog

git rebase
git backfill
git tag
git reset

git fetch

# git checkout 如今拆分为 git switch 和 git restore
```

## 裸仓库(中心仓库)

```shell
# 仓库不具有工作区(避免冲突), 仅用于远程推拉
```

