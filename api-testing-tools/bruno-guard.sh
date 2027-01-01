set -o pipefail
bru run | tee result.txt
! grep -q "Skipped" result.txt
