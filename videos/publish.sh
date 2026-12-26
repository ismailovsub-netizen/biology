#!/bin/bash
# publish.sh "message" id... : adds finished videos to the app. Order in list.txt = order given
set -e
M=$1; shift; R=/home/user/biology; K=~/kit
cd $R; [ -n "$RESET" ] && : > videos/list.txt
for i in "$@"; do s=$(ffprobe -v error -show_entries format=duration -of csv=p=0 $K/out/$i.mp4); t=$(python3 -c "s=round($s);print(f'{s//60}:{s%60:02d}')"); sed -i "/^$i /d" videos/list.txt; echo "$i $t $(stat -c%s $K/out/$i.mp4) $(git hash-object $K/out/$i.mp4 | cut -c1-8)" >> videos/list.txt; done
mkdir -p videos/lessons; cp $K/video-kit/{bio.js,bio2.js,tts.py} videos/; for i in $(cut -d' ' -f1 videos/list.txt); do cp $K/video-kit/lessons/$i.js videos/lessons/; done
mkdir -p /mnt/project-files/video-kit/biology/lessons; cp videos/*.js videos/tts.py videos/README.md /mnt/project-files/video-kit/biology/; cp videos/lessons/*.js /mnt/project-files/video-kit/biology/lessons/
python3 build.py; node tools/test.js
T=$'\n\nCo-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_0144xaVATGwoP29k5NcHm5uy'
git add -A; git diff --cached --quiet || git commit -qm "$M$T"; git push -q -u origin main
git fetch -q origin +gh-pages:refs/remotes/origin/gh-pages; rm -rf $K/pages; git worktree prune; git worktree add -q --detach $K/pages origin/gh-pages
cp -r dist/. $K/pages/; mkdir -p $K/pages/v; for i in "$@"; do cp $K/out/$i.mp4 $K/out/$i.vtt $K/pages/v/; done
cd $K/pages; git add -A; git commit -qm "$M$T"; git push -q origin HEAD:gh-pages; git log --oneline -1; ls v | wc -l; du -sh v
