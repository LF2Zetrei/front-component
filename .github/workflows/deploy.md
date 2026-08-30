name: Deploy
on:
  push:
    branches: [main]
jobs:
  deploy:
    uses: LF2Zetrei/infra-github-actions/.github/workflows/reusable-deploy.yml@main
    with:
      project_name: mon-nouveau-projet
      project_type: node
      remote_path: /home/lucas/apps/mon-nouveau-projet
    secrets:
      VPS_HOST: ${{ secrets.VPS_HOST }}
      VPS_USER: ${{ secrets.VPS_USER }}
      VPS_SSH_KEY: ${{ secrets.VPS_SSH_KEY }}