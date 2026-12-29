// Apps of my own, shown as products. Describe what they do for the person using
// them. Leave out architecture, technology, test evidence and other internals.
export const products = [
  {
    slug: "prosthoplan",
    name: "Prosthoplan",
    tagline: "The whole case, in one calm place.",
    line: "Patient records and planning for dentists, on iPhone and iPad.",
    intro:
      "Prosthoplan brings the clinic day, patient records and treatment planning together for dentists and prosthodontists.",
    platform: "iPhone and iPad",
    availability: "Coming to the App Store",
    operatingSystem: "iOS, iPadOS",
    category: "MedicalApplication",
    icon: "/media/prosthoplan-icon.webp",
    shape: "ipad",
    screenshots: [
      {
        src: "/media/prosthoplan-today.webp",
        width: 1800,
        height: 1350,
        alt: "Prosthoplan Today screen on iPad: a clinic day with two chairs, showing demo patients who are in the chair, waiting, late, or still to come.",
        caption: "See who is in the chair, who is waiting and who is late. Shown with demo patients."
      },
      {
        src: "/media/prosthoplan-schedule.webp",
        width: 1800,
        height: 1350,
        alt: "Prosthoplan Schedule screen on iPad: one day laid out by hour across two chairs, with seven demo appointments.",
        caption: "The day by hour and by chair. Shown with demo patients."
      }
    ],
    features: [
      {
        title: "Your day at a glance",
        body: "Every chair, every visit and every delay on one screen."
      },
      {
        title: "Records that stay with you",
        body: "Patient records are kept on your own iPhone and iPad."
      },
      {
        title: "You make the call",
        body: "Suggestions are drafts. Nothing counts until a dentist confirms it."
      },
      {
        title: "Less paperwork",
        body: "Schedule, lab work and recalls live beside the patient, not in another app."
      }
    ],
    note: "Prosthoplan is for record keeping and planning. It does not diagnose, and it does not replace clinical judgement."
  },
  {
    slug: "focusforge",
    name: "FocusForge",
    tagline: "Pause the keyboard. Keep your focus.",
    line: "A keyboard pause button and focus companion for your Mac.",
    intro:
      "Wipe down your keyboard, step away from your desk or stop yourself typing for a while. FocusForge pauses the keys and leaves the pointer working.",
    platform: "Mac",
    availability: "Coming to the Mac App Store",
    operatingSystem: "macOS",
    category: "UtilitiesApplication",
    icon: "/media/focusforge-icon.webp",
    shape: "window",
    screenshots: [
      {
        src: "/media/focusforge-status.webp",
        width: 920,
        height: 1804,
        alt: "FocusForge status window during a five-minute pause: time remaining, a Resume Keyboard button, quick pause lengths, and ten companion characters to choose from.",
        caption: "A five-minute pause, with ten companions to pick from. Shown with a simulated pause."
      }
    ],
    features: [
      {
        title: "One click to pause",
        body: "Choose one, five or fifteen minutes, set your own time, or pause until you say so."
      },
      {
        title: "Always a way back",
        body: "Your pointer keeps working, so the resume button is never out of reach."
      },
      {
        title: "Company while you work",
        body: "Pick one of ten animated companions. It speaks up when you drift off task."
      },
      {
        title: "Private by default",
        body: "FocusForge never stores what you type."
      }
    ],
    note: "FocusForge needs your permission in System Settings before it can pause the keyboard."
  },
  {
    slug: "spectrefs",
    name: "SpectreFS",
    tagline: "A vault for the files that matter.",
    line: "Keeps private files locked and encrypted on your Mac.",
    intro:
      "Put sensitive files in a SpectreFS vault and they stay encrypted until you unlock it. No account needed, and SpectreFS never goes online.",
    platform: "Mac",
    availability: "Coming soon for Mac",
    operatingSystem: "macOS",
    category: "SecurityApplication",
    icon: "/media/spectrefs-icon.webp",
    shape: "icon",
    screenshots: [],
    features: [
      {
        title: "Locks itself",
        body: "The vault closes on a timer, when your Mac sleeps and when the screen locks."
      },
      {
        title: "Tells you if something changed",
        body: "Checks your files and warns you if any were altered or went missing."
      },
      {
        title: "Share one file safely",
        body: "Encrypt a single file for one person without opening up the rest."
      },
      {
        title: "A way back in",
        body: "Print a recovery kit when you make a vault, in case you forget the password."
      }
    ],
    note: "SpectreFS is still in preview and has not had an independent security review. Keep another copy of anything important."
  }
];

// Addresses these apps had when they were listed as projects.
export const movedProjects = {
  "prosthplan-clinical-workstation": "prosthoplan",
  "focusforge-macos-focus-utility": "focusforge",
  "spectrefs-encrypted-vault-filesystem": "spectrefs"
};

export function getProductBySlug(slug) {
  return products.find((product) => product.slug === slug);
}
