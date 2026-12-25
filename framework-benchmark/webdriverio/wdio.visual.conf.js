// The normal setup plus the official visual service. The setup wizard offers it as an option
// ("Would you like to include Visual Testing to your setup?"), but it is off by default.
import path from 'node:path'
import { config as base } from './wdio.conf.js'

export const config = {
    ...base,
    services: [['visual', {
        baselineFolder: path.join(process.cwd(), 'test', 'baseline'),
        screenshotPath: process.env.SHOTS || path.join(process.cwd(), 'tmp')
    }]]
}
