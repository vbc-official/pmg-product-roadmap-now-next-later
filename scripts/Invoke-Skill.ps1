<#
.SYNOPSIS
PowerShell runner for standalone skill repository pmg-product-roadmap-now-next-later.
#>
[CmdletBinding()]
param(
    [ValidateSet('Info', 'Checklist', 'Template', 'Validate', 'InstallLocal')]
    [string]$Mode = 'Info',
    [string]$Path = '',
    [string]$TargetDir = '.agents/skills/pmg-product-roadmap-now-next-later'
)

$ErrorActionPreference = 'Stop'
$SkillId = '257'
$SkillSlug = 'pmg-product-roadmap-now-next-later'
$RepoUrl = 'https://github.com/vbc-official/pmg-product-roadmap-now-next-later.git'

$RequiredInputs = @(
    @{ Field = 'Company / Product Objectives (OKRs)'; Detail = 'Top 2 to 4 strategic goals and target metrics for the upcoming 2 to 4 quarters.' },
    @{ Field = 'Prioritized Initiatives & Discovery Queue'; Detail = 'Committed sprint/quarter work, upcoming discovery topics, and longer-term strategic bets.' },
    @{ Field = 'Audience & Cadence'; Detail = 'Primary readers (leadership, GTM, customers) and how often the roadmap is refreshed.' },
    @{ Field = 'Dependencies & Hard Deadlines'; Detail = 'True external commitments (regulatory dates, major conferences, partner launches) that constrain timing.' }
)
$Checklist = @(
    'Outcome-driven Now-Next-Later roadmap organized by strategic themes and OKRs.',
    'Roadmap card template with Problem, Target Outcome, Stage, and Confidence level.',
    'Portfolio balance breakdown (Feature Growth vs. Retention vs. Platform Health).',
    'Internal vs. GTM communication guidelines and monthly refresh cadence.'
)

switch ($Mode) {
    'Info' {
        [PSCustomObject]@{
            Id = $SkillId
            Slug = $SkillSlug
            Title = 'Outcome-Driven Now-Next-Later Product Roadmaps'
            Category = 'Product Management & Agile'
            RequiredInputs = $RequiredInputs.Count
            ChecklistItems = $Checklist.Count
            CloneCommand = "git clone $RepoUrl $TargetDir"
        } | Format-List
    }
    'Checklist' {
        for ($i = 0; $i -lt $Checklist.Count; $i++) {
            Write-Output ("{0}. [ ] {1}" -f ($i + 1), $Checklist[$i])
        }
    }
    'Template' {
        $outPath = if ($Path) { $Path } else { "$SkillSlug-input.json" }
        $tpl = [ordered]@{}
        foreach ($item in $RequiredInputs) { $tpl[$item.Field] = '' }
        $tpl | ConvertTo-Json -Depth 4 | Set-Content -Path $outPath -Encoding UTF8
        Write-Output "Created template at $outPath"
    }
    'Validate' {
        if (-not $Path -or -not (Test-Path $Path)) { throw "Provide an existing JSON file via -Path." }
        $payload = Get-Content -Path $Path -Raw -Encoding UTF8 | ConvertFrom-Json
        $missing = @()
        $present = @()
        foreach ($item in $RequiredInputs) {
            $f = $item.Field
            $val = $payload.$f
            if ($null -eq $val -or [string]::IsNullOrWhiteSpace([string]$val)) { $missing += $f } else { $present += $f }
        }
        [PSCustomObject]@{ Skill = $SkillSlug; Ready = ($missing.Count -eq 0); Present = $present; Missing = $missing } | ConvertTo-Json -Depth 4
        if ($missing.Count -gt 0) { exit 2 }
    }
    'InstallLocal' {
        git clone $RepoUrl $TargetDir
    }
}
