@Library('ci-cd-jenkins-lib@main') _

standardAppPipelineManaged_v3(
    appName: 'chouxcream-celebration-nextjs',
    orgName: 'ponlponl123',

    bumpIncludes: [
        [file: 'deployment',    path: 'web/chouxcream-celebration-nextjs/'],
    ],

    githubProtocol: 'https://',
    githubCreds: 'github-app-ponlponl123-cicd',

    gitopsProtocol: 'git@',
    gitopsCreds: 'github-ponlponl123-ssh-gitops',

    branchName: 'main'
)
