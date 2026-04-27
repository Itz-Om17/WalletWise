#!/usr/bin/env python3
import subprocess
import re
import os

# Set environment to skip filter-branch warning
os.environ['FILTER_BRANCH_SQUELCH_WARNING'] = '1'

# Create a script that will be used as the tree-filter
script_content = r'''
import os
import re
import sys

if os.path.isfile('llm_feedback.py'):
    with open('llm_feedback.py', 'r', encoding='utf-8', errors='ignore') as f:
        content = f.read()
    
    # Replace any hardcoded Groq API key with the environment variable version
    # Pattern: GROQ_API_KEY = "gsk_..."
    content = re.sub(
        r'GROQ_API_KEY\s*=\s*["\']gsk_[A-Za-z0-9_]+["\']',
        'GROQ_API_KEY = os.environ.get("GROQ_API_KEY")',
        content
    )
    
    # Also replace if it's imported or assigned from a secret
    content = re.sub(
        r'gsk_[A-Za-z0-9_]+',
        'os.environ.get("GROQ_API_KEY")',
        content
    )
    
    with open('llm_feedback.py', 'w', encoding='utf-8') as f:
        f.write(content)
'''

# Write the script to a temp file
with open('cleanup_temp.py', 'w') as f:
    f.write(script_content)

# Run git filter-branch with this script
cmd = [
    'git', 'filter-branch', '-f',
    '--tree-filter', f'python cleanup_temp.py',
    '--', '--all'
]

try:
    result = subprocess.run(cmd, capture_output=True, text=True, timeout=60)
    print("STDOUT:", result.stdout)
    print("STDERR:", result.stderr)
    print("Return code:", result.returncode)
finally:
    # Clean up
    if os.path.exists('cleanup_temp.py'):
        os.remove('cleanup_temp.py')
