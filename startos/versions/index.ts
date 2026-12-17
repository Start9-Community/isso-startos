import { VersionGraph } from '@start9labs/start-sdk'
import { current } from './current'
import { v_0_14_0_9 } from './v0.14.0_9'

export const versionGraph = VersionGraph.of({
  current,
  other: [v_0_14_0_9],
})
