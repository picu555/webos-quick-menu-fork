/* What the menu knows without being told. Your own names and logos come from the logo page and live in mine/. */
window.MENU_CONFIG = {
  // Devices that are recognised by the name the TV gives them. h: the logo's height, so they all look the same size.
  // tone: the color of the menu while this device is on, mono: a logo of one color, drawn in white then, in the Glass theme.
  // short: the name where four inputs stand in one line, in the Glass theme.
  presets: {
    appletv: { name: 'Apple TV', logo: 'logos/appletv.png', tone: 'silver', h: 48, match: /apple ?(tv|ott)/i },
    ps5: { name: 'PlayStation 5', short: 'PS5', logo: 'logos/ps5.svg', tone: 'blue', mono: true, h: 48, match: /playstation|\bps[345]\b/i },
    'switch': { name: 'Nintendo Switch', short: 'Switch', logo: 'logos/switch.svg', tone: 'red', mono: true, h: 44, match: /nintendo|\bswitch ?\d?\b/i },
    mac: { name: 'Mac', logo: 'logos/mac.svg', tone: 'silver', h: 46, match: /\bi?mac(book)?\b/i },
    pc: { name: 'PC', logo: 'logos/pc.svg', tone: 'violet', h: 42, match: /\bpc\b|\bwindows\b/i }
  },
  recognise: function (name) {
    var presets = this.presets;
    return Object.keys(presets).filter(function (k) { return presets[k].match.test(name || ''); })[0] || '';
  }
  // inputs: { HDMI_1: { name: 'Projector', logo: 'logos/box.svg', h: 48, hidden: false } },   // when there is no logo page
  // lang: 'en',              // 'de', 'en' or 'pt'; defaults to the TV's language
  // brightnessStep: 5,
  // residency: 'hide'        // 'hide' keeps the page loaded between openings, 'close' does not
};
