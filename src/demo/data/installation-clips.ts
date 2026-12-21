/**
 * Short clips of real Ecozynth installations, hosted on Wistia (sound removed).
 * id = Wistia media id; thumbnail from Wistia's oEmbed. Edit captions here.
 */
export type InstallationClip = { id: string; caption: string; seconds: number; thumbnail: string }

const thumb = (delivery: string) => `https://embed-ssl.wistia.com/deliveries/${delivery}.jpg?image_crop_resized=360x640`

export const installationClips: InstallationClip[] = [
  { id: 'df5tmwjl7y', caption: 'Rooftop panels on an elevated structure', seconds: 9, thumbnail: thumb('2eabeb691ad460eb58796b37204c560a2e713040') },
  { id: 'ij7ria9xw0', caption: 'Panels on a flat RCC roof', seconds: 8, thumbnail: thumb('91d2c7b3ff268715ee89a3041df4360c69f71530') },
  { id: 'cutzg4ebsz', caption: 'Panels on a sloped tiled roof', seconds: 7, thumbnail: thumb('2caae6e80c970763b80508f307ed9e951c83a606') },
  { id: 'hzkmcjbmqb', caption: 'Panels above a sheet roof', seconds: 6, thumbnail: thumb('bf00f816e2c38964d2d8a02e805fbc5fc900b375') },
  { id: 'c6c32eggeu', caption: 'Inverter and DCDB fitted on the wall', seconds: 6, thumbnail: thumb('f5cae6c44ed6c9d4023050b148d8a41c03d582ca') },
  { id: 'rsu8jirz0y', caption: 'Inverter with neat conduit wiring', seconds: 6, thumbnail: thumb('d6557fbbf32109ddd370890220165109664d7962') },
  { id: '9wwpfxkvat', caption: 'Solar ACDB wiring', seconds: 13, thumbnail: thumb('11168a15a256cf8eac521c58fb7dfb101dbcf591') },
]
