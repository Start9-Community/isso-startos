import { VersionInfo, IMPOSSIBLE } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.14.0:10',
  releaseNotes: {
    en_US: 'Embed Code lists only addresses reachable from outside the server.',
    es_ES:
      'Embed Code solo muestra direcciones accesibles desde fuera del servidor.',
    de_DE:
      'Embed Code listet nur Adressen auf, die von außerhalb des Servers erreichbar sind.',
    pl_PL: 'Embed Code pokazuje tylko adresy osiągalne spoza serwera.',
    fr_FR:
      'Embed Code ne propose que des adresses accessibles depuis l’extérieur du serveur.',
  },
  migrations: {
    up: async () => {},
    down: IMPOSSIBLE,
  },
})
