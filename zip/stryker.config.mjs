export default {
 mutate:['generated/core.mjs','generated/storage.mjs','generated/notes.mjs','generated/analytics.mjs'],
 testRunner:'vitest',
 vitest:{configFile:'vitest.mutation.config.mjs'},
 coverageAnalysis:'perTest',
 // The tested modules are JavaScript. Rewriting HTML in the sandbox invalidates verifyBuild().
 disableTypeChecks:false,
 reporters:['clear-text','progress','html','json'],
 htmlReporter:{fileName:'reports/mutation/index.html'},
 jsonReporter:{fileName:'reports/mutation/mutation.json'},
 thresholds:{high:85,low:70,break:70},
 concurrency:2,
 timeoutMS:30000,
 ignorePatterns:['reports','evidence','.github','.yarn','tests/pw','wydanie']
};
