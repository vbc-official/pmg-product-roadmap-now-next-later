#!/usr/bin/env bash
set -euo pipefail

SKILL_ID="257"
SKILL_SLUG="pmg-product-roadmap-now-next-later"
REPO_URL="https://github.com/vbc-official/pmg-product-roadmap-now-next-later.git"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

show_help() {
  cat <<EOF
Usage: bash scripts/quickstart.sh [--info | --inputs | --checklist | --template FILE | --validate FILE | --install DIR]
Skill: [${SKILL_ID}] ${SKILL_SLUG}
EOF
}

show_info() {
  printf 'Skill ID: %s\n' "${SKILL_ID}"
  printf 'Slug:     %s\n' "${SKILL_SLUG}"
  printf 'Repo:     %s\n' "${REPO_URL}"
}

show_inputs() {
  printf 'Required inputs for %s:\n' "${SKILL_SLUG}"
  printf '  - %s: %s\n' "Company / Product Objectives (OKRs)" "Top 2 to 4 strategic goals and target metrics for the upcoming 2 to 4 quarters."
  printf '  - %s: %s\n' "Prioritized Initiatives & Discovery Queue" "Committed sprint/quarter work, upcoming discovery topics, and longer-term strategic bets."
  printf '  - %s: %s\n' "Audience & Cadence" "Primary readers (leadership, GTM, customers) and how often the roadmap is refreshed."
  printf '  - %s: %s\n' "Dependencies & Hard Deadlines" "True external commitments (regulatory dates, major conferences, partner launches) that constrain timing."
}

show_checklist() {
  printf 'Verification checklist for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. [ ] Outcome-driven Now-Next-Later roadmap organized by strategic themes and OKRs."
  printf '%s\n' "2. [ ] Roadmap card template with Problem, Target Outcome, Stage, and Confidence level."
  printf '%s\n' "3. [ ] Portfolio balance breakdown (Feature Growth vs. Retention vs. Platform Health)."
  printf '%s\n' "4. [ ] Internal vs. GTM communication guidelines and monthly refresh cadence."
}

MODE="${1:---info}"
case "${MODE}" in
  --help|-h) show_help ;;
  --info) show_info ;;
  --inputs) show_inputs ;;
  --checklist) show_checklist ;;
  --template)
    OUT_FILE="${2:-input-template.json}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --template "${OUT_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --template "${OUT_FILE}"; fi
    ;;
  --validate)
    IN_FILE="${2:?Missing input JSON file path}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --validate "${IN_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --validate "${IN_FILE}"; fi
    ;;
  --install)
    TARGET_DIR="${2:-.agents/skills/${SKILL_SLUG}}"
    git clone "${REPO_URL}" "${TARGET_DIR}"
    ;;
  *)
    show_help
    exit 1
    ;;
esac
