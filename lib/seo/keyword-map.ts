/**
 * Search-intent map: which page owns which query. Every keyword belongs to
 * exactly one page, so pages don't compete with each other (cannibalization).
 * The unit tests enforce that, and the SEO e2e test checks that each primary
 * keyword appears in the page's title or H1.
 *
 * This is a planning document, not a list of words to insert into pages.
 * Copy is written for the intent; keywords only guide which page answers it.
 * Volume/difficulty figures come from competitor keyword research (approximate,
 * global) and are recorded in docs/seo-architecture.md, not here.
 */
export type SearchIntent = "tool" | "file-size" | "application" | "hub";

export interface KeywordTarget {
  path: string;
  primary: string;
  secondary: string[];
  intent: SearchIntent;
  /** Pages that support this one with contextual links. */
  supportedBy: string[];
}

export const KEYWORD_MAP: KeywordTarget[] = [
  {
    path: "/tools/image-resizer",
    primary: "image resizer",
    secondary: ["resize image", "photo resizer", "resize image online", "image resizer online", "resize photo", "photo resize", "image resize", "online image resizer", "resize image by pixels", "resize image by percentage"],
    intent: "tool",
    supportedBy: ["/", "/tools/bulk-image-resizer", "/tools/image-cropper", "/tools/heic-to-jpg", "/tools/image-compressor", "/tools/resize-jpg", "/tools/resize-png", "/tools/resize-webp", "/tools/resize-gif"],
  },
  {
    path: "/tools/resize-jpg",
    primary: "resize jpg",
    secondary: ["jpg resize", "resize jpeg", "jpg resizer", "jpeg resizer", "resize jpg online", "jpg dpi"],
    intent: "tool",
    supportedBy: ["/tools/image-resizer", "/tools/jpg-to-png", "/tools/bulk-image-resizer", "/tools/resize-webp"],
  },
  {
    path: "/tools/resize-png",
    primary: "resize png",
    secondary: ["png resizer", "png resize", "resize png online", "resize transparent png", "resize png without losing transparency"],
    intent: "tool",
    supportedBy: ["/tools/image-resizer", "/tools/png-to-jpg", "/tools/resize-jpg", "/tools/resize-gif"],
  },
  {
    path: "/tools/resize-webp",
    primary: "resize webp",
    secondary: ["webp resizer", "webp resize", "resize webp online", "resize webp image"],
    intent: "tool",
    supportedBy: ["/tools/image-resizer", "/tools/webp-to-jpg", "/tools/resize-jpg"],
  },
  {
    path: "/tools/resize-gif",
    primary: "resize gif",
    secondary: ["gif resizer", "resize animated gif", "gif resize", "resize gif online", "make gif smaller"],
    intent: "tool",
    supportedBy: ["/tools/image-resizer", "/tools/resize-png", "/tools/bulk-image-resizer"],
  },
  {
    path: "/tools/youtube-thumbnail",
    primary: "youtube thumbnail size",
    secondary: ["youtube thumbnail maker", "youtube shorts thumbnail size", "youtube thumbnail resizer", "youtube thumbnail size in mb", "youtube thumbnail without cropping"],
    intent: "tool",
    supportedBy: ["/tools/instagram-image-resizer", "/tools/image-resizer"],
  },
  {
    path: "/tools/instagram-image-resizer",
    primary: "instagram image resizer",
    secondary: [
      "image resizer for instagram",
      "resize image for instagram",
      "instagram photo resizer",
      "instagram post resizer",
      "instagram picture resizer",
      "instagram image size",
      "instagram post size",
      "instagram image dimensions",
      "resize instagram post to 1080x1080",
      "instagram portrait post size",
      "instagram story size",
      "instagram reel size",
      "instagram square image resizer",
      "instagram 4:5 image resizer",
      "instagram 3:4 image size",
      "instagram image cropper",
      "resize photo for instagram without cropping",
      "instagram image resizer online free",
    ],
    intent: "tool",
    supportedBy: ["/", "/tools/image-resizer", "/tools/image-cropper"],
  },
  {
    path: "/tools/image-compressor",
    primary: "image compressor",
    secondary: ["compress image", "photo compressor", "compress photo", "compress jpeg", "jpeg compressor", "jpg compress", "compress jpg", "reduce image size", "reduce jpg size", "decrease image size", "compress png", "jpg compressor", "compress image online"],
    intent: "tool",
    supportedBy: ["/tools/image-resizer", "/tools/png-to-jpg", "/tools/100kb-photo", "/tools/webp-to-jpg"],
  },
  {
    path: "/tools/resize-image-to-kb",
    primary: "resize image in kb",
    secondary: ["change image size in kb", "resize image by kb", "image size reducer", "photo size reducer", "jpg size reducer", "kb reducer", "reduce image size in kb", "resize image to specific kb", "image kb resize", "resize image 20kb to 50kb", "resize image between 20kb and 50kb", "resize image 10kb to 20kb"],
    intent: "file-size",
    supportedBy: ["/tools/20kb-photo", "/tools/50kb-photo", "/tools/100kb-photo", "/tools/200kb-photo", "/tools/image-compressor"],
  },
  {
    path: "/tools/10kb-photo",
    primary: "resize image to 10kb",
    // Search Console, Oct 2026: "resize image 10kb to 20kb" (support for the KB tool).
    secondary: ["compress image to 10kb", "photo resize 10kb", "signature 10kb", "image under 10kb"],
    intent: "file-size",
    supportedBy: ["/tools/resize-image-to-kb", "/tools/20kb-photo", "/tools/signature-resizer"],
  },
  {
    path: "/tools/30kb-photo",
    primary: "resize image to 30kb",
    secondary: ["compress image to 30kb", "photo under 30kb", "30kb photo", "signature 30kb"],
    intent: "file-size",
    supportedBy: ["/tools/resize-image-to-kb", "/tools/20kb-photo", "/tools/50kb-photo", "/tools/rrb-photo"],
  },
  {
    path: "/tools/500kb-photo",
    primary: "compress image to 500kb",
    secondary: ["resize image to 500kb", "reduce photo size to 500kb", "image under 500kb", "500kb photo"],
    intent: "file-size",
    supportedBy: ["/tools/resize-image-to-kb", "/tools/200kb-photo", "/tools/image-compressor"],
  },
  {
    path: "/tools/200x230-photo",
    primary: "resize photo to 200x230",
    secondary: ["200x230 photo", "photo 200x230 pixels", "200 x 230 photo resize", "bank exam photo size 200x230", "200x230 photo size"],
    intent: "file-size",
    supportedBy: ["/tools/ibps-photo", "/tools/sbi-photo", "/tools/passport-photo-resizer"],
  },
  {
    path: "/tools/413x531-photo",
    primary: "413x531 pixels photo",
    secondary: ["3.5 x 4.5 cm photo in pixels", "413 x 531 photo", "passport size photo 413x531", "35x45 mm photo pixels", "413x531 photo size"],
    intent: "file-size",
    supportedBy: ["/tools/passport-photo", "/tools/resize-image-in-cm"],
  },
  {
    path: "/tools/630x810-photo",
    primary: "resize photo to 630x810",
    secondary: ["630x810 photo", "630 810 photo size", "630 x 810 pixels photo"],
    intent: "file-size",
    supportedBy: ["/tools/413x531-photo", "/tools/passport-photo-resizer"],
  },
  {
    path: "/tools/600x600-photo",
    primary: "600x600 pixel photo",
    secondary: ["2x2 photo maker", "600 x 600 photo", "2 x 2 inch photo in pixels", "square photo 600x600", "make photo 600x600"],
    intent: "file-size",
    supportedBy: ["/tools/passport-photo", "/tools/413x531-photo"],
  },
  {
    path: "/tools/140x60-signature",
    primary: "signature 140x60 pixels",
    secondary: ["140x60 signature", "signature size 140 x 60", "resize signature to 140x60", "rrb signature 140 60 pixels"],
    intent: "tool",
    supportedBy: ["/tools/signature-resizer", "/tools/ibps-photo", "/tools/rrb-photo"],
  },
  {
    path: "/tools/20kb-signature",
    primary: "signature resize to 20 kb",
    secondary: ["signature 20kb", "signature 10 to 20 kb", "signature under 20kb", "ssc signature 20kb"],
    intent: "tool",
    supportedBy: ["/tools/signature-resizer", "/tools/ssc-photo", "/tools/140x60-signature"],
  },
  {
    path: "/tools/30kb-signature",
    primary: "signature under 30 kb",
    secondary: ["30kb signature", "signature 30 kb resize", "signature size 30kb"],
    intent: "tool",
    supportedBy: ["/tools/signature-resizer", "/tools/20kb-signature", "/tools/rrb-photo"],
  },
  {
    path: "/tools/thumb-impression-resizer",
    primary: "thumb impression resizer",
    secondary: ["thumb impression size", "left thumb impression 240x240", "thumb impression for bank exam", "resize thumb impression"],
    intent: "tool",
    supportedBy: ["/tools/ibps-photo", "/tools/sbi-photo", "/tools/signature-resizer"],
  },
  {
    path: "/tools/20kb-photo",
    primary: "resize image to 20kb",
    secondary: ["compress image to 20kb", "image compressor to 20kb", "20kb photo", "photo resize to 20kb"],
    intent: "file-size",
    supportedBy: ["/tools/resize-image-to-kb", "/tools/50kb-photo", "/tools/ssc-photo", "/tools/signature-resizer"],
  },
  {
    path: "/tools/50kb-photo",
    primary: "resize image to 50kb",
    secondary: ["compress image to 50kb", "image compressor to 50kb", "50kb photo", "photo under 50kb"],
    intent: "file-size",
    supportedBy: ["/tools/resize-image-to-kb", "/tools/20kb-photo", "/tools/100kb-photo", "/tools/ibps-photo", "/tools/image-compressor"],
  },
  {
    path: "/tools/100kb-photo",
    primary: "resize image to 100kb",
    secondary: ["compress image to 100kb", "image compressor to 100kb", "100kb photo", "reduce photo to 100kb", "image size less than 100kb"],
    intent: "file-size",
    supportedBy: ["/tools/resize-image-to-kb", "/tools/50kb-photo", "/tools/200kb-photo", "/tools/image-compressor"],
  },
  {
    path: "/tools/200kb-photo",
    primary: "resize image to 200kb",
    secondary: ["compress image to 200kb", "image compressor to 200kb", "200kb photo", "photo size 200 kb", "image resizer 200kb", "increase jpg size to 200kb"],
    intent: "file-size",
    supportedBy: ["/tools/100kb-photo", "/tools/neet-photo", "/tools/image-compressor"],
  },
  {
    path: "/tools/jpg-to-png",
    primary: "jpg to png",
    secondary: ["jpg to png converter", "jpeg to png", "convert jpg to png"],
    intent: "tool",
    supportedBy: ["/tools/png-to-jpg", "/tools/heic-to-jpg"],
  },
  {
    path: "/tools/image-to-jpg",
    primary: "image to jpg",
    // Google India autocomplete, 18 Oct 2026, adds KB limits: "image to jpg converter 100 kb", "photo to jpg converter 50kb".
    secondary: ["image to jpg converter", "photo to jpg", "photo to jpg converter", "convert image to jpg", "avif to jpg", "bmp to jpg"],
    intent: "tool",
    supportedBy: ["/tools/png-to-jpg", "/tools/webp-to-jpg", "/tools/heic-to-jpg"],
  },
  {
    path: "/tools/png-to-jpg",
    primary: "png to jpg",
    // Google India autocomplete, 31 Oct 2026: all ten "png to jpg under …" suggestions are size limits.
    secondary: ["png to jpg converter", "convert png to jpg", "png to jpeg", "png to jpg under 50kb", "png to jpg under 100kb", "png to jpg under 200kb", "png to jpg under 20kb", "convert png to jpg under 50kb"],
    intent: "tool",
    supportedBy: ["/tools/jpg-to-png", "/tools/image-compressor", "/tools/webp-to-jpg"],
  },
  {
    path: "/tools/webp-to-jpg",
    primary: "webp to jpg",
    secondary: ["webp to jpg converter", "convert webp to jpg", "webp to jpeg"],
    intent: "tool",
    supportedBy: ["/tools/png-to-jpg"],
  },
  {
    path: "/tools/heic-to-jpg",
    primary: "heic to jpg",
    secondary: ["heic to jpg converter", "convert heic to jpg", "how to convert heic to jpg", "iphone photo to jpg"],
    intent: "tool",
    supportedBy: ["/tools/jpg-to-png", "/tools/image-resizer"],
  },
  {
    path: "/tools/svg-to-png",
    primary: "svg to png",
    secondary: ["svg to png converter", "convert svg to png"],
    intent: "tool",
    supportedBy: ["/tools/png-to-svg"],
  },
  {
    path: "/tools/png-to-svg",
    primary: "png to svg",
    secondary: ["png to svg converter", "convert png to vector", "image to svg"],
    intent: "tool",
    supportedBy: ["/tools/svg-to-png"],
  },
  {
    path: "/tools/image-cropper",
    primary: "crop image",
    secondary: ["image cropper", "crop image online", "photo cropper", "online image cropper", "crop photo", "image crop"],
    intent: "tool",
    supportedBy: ["/tools/image-resizer", "/tools/50kb-photo", "/tools/ssc-photo", "/tools/passport-photo"],
  },
  {
    path: "/tools/bulk-image-resizer",
    primary: "bulk image resizer",
    secondary: ["resize multiple images", "bulk resize images", "resize multiple photos", "batch image resize"],
    intent: "tool",
    supportedBy: ["/tools/image-resizer", "/tools/heic-to-jpg", "/tools/200kb-photo"],
  },
  {
    path: "/tools/signature-resizer",
    primary: "signature resize",
    secondary: ["signature resizer", "resize signature", "signature image resize", "signature resize online"],
    intent: "tool",
    supportedBy: ["/tools/20kb-photo", "/tools/ssc-photo", "/tools/neet-photo", "/tools/image-cropper"],
  },
  {
    path: "/tools/passport-photo",
    primary: "passport size photo",
    secondary: ["passport size photo maker", "passport photo maker", "passport photo size", "passport photo", "passport size photo in pixels", "us passport photo size", "2x2 passport photo", "schengen visa photo size"],
    intent: "application",
    supportedBy: ["/tools/passport-photo-resizer", "/tools/100kb-photo", "/tools/application-photos"],
  },
  {
    path: "/tools/passport-photo-resizer",
    primary: "passport photo resizer",
    secondary: ["resize passport photo", "visa photo resizer", "custom photo size in pixels and kb"],
    intent: "tool",
    supportedBy: ["/tools/passport-photo", "/tools/image-cropper", "/tools/application-photos"],
  },
  {
    path: "/tools/application-photos",
    primary: "exam photo size",
    secondary: ["photo size for government exams", "exam photo and signature size", "photo size for online application"],
    intent: "hub",
    supportedBy: ["/tools", "/tools/ibps-photo", "/tools/sbi-photo", "/tools/ssc-photo", "/tools/neet-photo", "/tools/upsc-photo"],
  },
  {
    path: "/tools/ssc-photo",
    primary: "ssc photo",
    secondary: ["ssc photo size", "ssc signature size", "ssc signature resize", "ssc live photo", "ssc gd signature size", "ssc gd photo size"],
    intent: "application",
    supportedBy: ["/tools/20kb-photo", "/tools/application-photos"],
  },
  {
    path: "/tools/upsc-photo",
    primary: "upsc photo",
    secondary: ["upsc photo size", "upsc signature size", "upsc photo resizer", "upsc triple signature", "upsc photo and signature size"],
    intent: "application",
    supportedBy: ["/tools/application-photos", "/tools/nda-cds-photo"],
  },
  {
    path: "/tools/nda-cds-photo",
    primary: "nda photo size",
    // Google India autocomplete, 3 Dec 2026: "nda photo resizer", "nda photo size in kb", "nda signature size", "upsc cds photo size".
    secondary: ["cds photo size", "nda photo resizer", "nda photo size in kb", "nda signature size", "nda signature format", "upsc nda photo size", "upsc cds photo size", "nda form photo size"],
    intent: "application",
    supportedBy: ["/tools/upsc-photo", "/tools/application-photos", "/tools/afcat-photo"],
  },
  {
    path: "/tools/ibps-photo",
    primary: "ibps photo",
    secondary: ["ibps photo size", "ibps signature size", "ibps photo resizer", "ibps thumb impression size", "left thumb impression size for ibps po", "ibps hand written declaration size"],
    intent: "application",
    supportedBy: ["/tools/50kb-photo", "/tools/20kb-photo", "/tools/sbi-photo", "/tools/application-photos"],
  },
  {
    path: "/tools/rrb-photo",
    primary: "rrb ntpc photo",
    // Google India autocomplete, 18 Oct 2026: "rrb ntpc photo and signature size converter", "rrb ntpc photo size in pixels".
    secondary: ["rrb ntpc photo size", "rrb ntpc signature size", "rrb photo resizer", "rrb ntpc photo and signature size", "rrb signature size", "rrb group d photo size", "rrb group d signature size"],
    intent: "application",
    supportedBy: ["/tools/application-photos", "/tools/signature-resizer", "/tools/ssc-photo"],
  },
  {
    path: "/tools/upsssc-photo",
    primary: "upsssc photo",
    secondary: ["upsssc photo size", "upsssc otr photo size", "upsssc signature size", "upsssc pet photo size", "upsssc photo resizer"],
    intent: "application",
    supportedBy: ["/tools/application-photos", "/tools/signature-resizer", "/tools/rrb-photo"],
  },
  {
    path: "/tools/dsssb-photo",
    primary: "dsssb photo",
    secondary: ["dsssb photo size", "dsssb photo and signature size", "dsssb photo resize", "dsssb signature size", "dsssb id proof size"],
    intent: "application",
    supportedBy: ["/tools/application-photos", "/tools/signature-resizer", "/tools/upsssc-photo"],
  },
  {
    path: "/tools/sbi-photo",
    primary: "sbi photo",
    secondary: ["sbi photo size", "sbi signature size", "sbi po photo size", "sbi thumb impression size", "left thumb impression size for sbi po", "sbi hand written declaration"],
    intent: "application",
    supportedBy: ["/tools/ibps-photo", "/tools/50kb-photo", "/tools/application-photos"],
  },
  {
    path: "/tools/neet-photo",
    primary: "neet photo",
    secondary: ["neet photo size", "neet signature size", "neet photo resizer"],
    intent: "application",
    supportedBy: ["/tools/200kb-photo", "/tools/100kb-photo", "/tools/application-photos"],
  },
  {
    path: "/tools/jee-main-photo",
    primary: "jee main photo",
    // Google India autocomplete, 25 Oct 2026: "jee main photo size in kb / in pixels / converter", "jee main signature size converter".
    secondary: ["jee main photo size", "jee main signature size", "jee mains photo and signature size", "jee main photo size in kb", "jee mains photo resizer"],
    intent: "application",
    supportedBy: ["/tools/neet-photo", "/tools/200kb-photo", "/tools/application-photos"],
  },
  {
    path: "/tools/upessc-photo",
    primary: "upessc photo",
    // Google India autocomplete, 25 Oct 2026: "up tgt photo and signature size", "upessc hand written declaration", "upessc otr declaration".
    secondary: ["up tgt photo and signature size", "upessc signature size", "upessc hand written declaration", "upessc otr declaration", "up tgt photo size"],
    intent: "application",
    supportedBy: ["/tools/application-photos", "/tools/upsssc-photo", "/tools/signature-resizer"],
  },
  {
    path: "/tools/uptet-photo",
    primary: "uptet photo",
    // Google India autocomplete, 3 Dec 2026: "uptet photo and signature size", "uptet photo resizer", "uptet live photo", "uptet signature resize".
    secondary: ["uptet photo and signature size", "uptet photo size", "uptet photo resizer", "uptet signature size", "uptet signature resize", "uptet live photo", "up tet photo size", "uptet form photo size"],
    intent: "application",
    supportedBy: ["/tools/application-photos", "/tools/upessc-photo", "/tools/signature-resizer"],
  },
  {
    path: "/tools/up-bed-jee-photo",
    primary: "up b.ed jee photo size",
    // Searches seen on competitor pages and Google India, 17 Dec 2026: "up bed photo size", "up bed photo resizer".
    secondary: ["up bed photo size", "up bed jee photo and signature size", "up b.ed signature size", "up bed photo resizer", "up b.ed finger impression size", "up bed jee photo"],
    intent: "application",
    supportedBy: ["/tools/application-photos", "/tools/uptet-photo", "/tools/thumb-impression-resizer"],
  },
  {
    path: "/tools/ptet-photo",
    primary: "ptet photo size",
    secondary: ["rajasthan ptet photo size", "ptet photo and signature size", "ptet signature size", "ptet thumb impression size", "ptet photo resizer"],
    intent: "application",
    supportedBy: ["/tools/application-photos", "/tools/up-bed-jee-photo", "/tools/thumb-impression-resizer"],
  },
  {
    path: "/tools/bstc-photo",
    primary: "bstc photo size",
    secondary: ["pre deled photo size", "bstc photo and signature size", "bstc signature size", "bstc thumb impression size", "bstc photo resizer"],
    intent: "application",
    supportedBy: ["/tools/application-photos", "/tools/ptet-photo", "/tools/thumb-impression-resizer"],
  },
  {
    path: "/tools/bihar-bed-cet-photo",
    primary: "bihar b.ed cet photo size",
    secondary: ["bihar bed photo size", "bihar b.ed photo and signature size", "bihar b.ed signature size", "bihar bed photo resizer"],
    intent: "application",
    supportedBy: ["/tools/application-photos", "/tools/up-bed-jee-photo", "/tools/signature-resizer"],
  },
  {
    path: "/tools/dcece-photo",
    primary: "dcece photo size",
    secondary: ["dcece placard photo", "bihar polytechnic photo size", "dcece photo and signature size", "dcece photo resizer", "bihar paramedical photo size"],
    intent: "application",
    supportedBy: ["/tools/application-photos", "/tools/bpsc-photo", "/tools/resize-image-to-kb"],
  },
  {
    path: "/tools/bihar-police-photo",
    primary: "bihar police photo size",
    secondary: ["csbc photo size", "bihar police signature size", "bihar police constable photo size", "csbc hindi signature", "bihar police photo resizer"],
    intent: "application",
    supportedBy: ["/tools/application-photos", "/tools/bpsc-photo", "/tools/signature-resizer"],
  },
  {
    path: "/tools/htet-photo",
    primary: "htet photo size",
    secondary: ["htet photo and signature size", "htet signature size", "htet thumb impression size", "haryana tet photo size", "htet photo resizer"],
    intent: "application",
    supportedBy: ["/tools/application-photos", "/tools/ctet-photo", "/tools/thumb-impression-resizer"],
  },
  {
    path: "/tools/driving-licence-photo",
    primary: "driving licence photo",
    secondary: ["driving licence photo size", "sarathi photo size", "sarathi photo and signature size", "learner licence photo size", "dl photo upload size", "parivahan photo size"],
    intent: "application",
    supportedBy: ["/tools/application-photos", "/tools/signature-resizer", "/tools/white-background-photo"],
  },
  {
    path: "/tools/voter-id-photo",
    primary: "voter id photo size",
    secondary: ["form 6 photo size", "voter id photo upload size", "voter card photo size", "eci photo size"],
    intent: "application",
    supportedBy: ["/tools/application-photos", "/tools/white-background-photo", "/tools/413x531-photo"],
  },
  {
    path: "/tools/all-exam-photo-signature",
    primary: "all exam photo resizer",
    secondary: ["photo and signature resizer for all exams", "all exam photo and signature resizer", "photo resizer for all exams", "signature resizer for all exams"],
    intent: "application",
    supportedBy: ["/tools/application-photos", "/tools/ssc-photo", "/tools/rrb-photo"],
  },
  {
    path: "/tools/exam-photo-checker",
    primary: "exam photo checker",
    secondary: ["why is my photo rejected", "photo rejected in ssc form", "signature checker", "photo checker for exam form", "photo rejected in exam form"],
    intent: "application",
    supportedBy: ["/tools/application-photos", "/tools/all-exam-photo-signature", "/tools/live-photo-practice"],
  },
  {
    path: "/tools/live-photo-practice",
    primary: "live photo capture",
    secondary: ["live photo capture practice", "live photo capture rules", "live photo capture ssc", "live photo practice", "ssc live photo glasses"],
    intent: "application",
    supportedBy: ["/tools/ssc-photo", "/tools/rrb-photo", "/tools/up-police-photo"],
  },
  {
    path: "/tools/india-visa-photo",
    primary: "indian visa photo size",
    secondary: ["india visa photo requirements", "india e visa photo", "indian visa photo resize", "india visa photo size in kb", "indian visa photo 350x350"],
    intent: "application",
    supportedBy: ["/tools/passport-photo", "/tools/application-photos", "/tools/600x600-photo"],
  },
  {
    path: "/tools/pan-card-photo",
    primary: "pan card photo size",
    secondary: ["pan card signature size", "pan card photo size in kb", "pan card photo resize", "nsdl pan photo size", "pan card photo and signature size"],
    intent: "application",
    supportedBy: ["/tools/application-photos", "/tools/voter-id-photo", "/tools/20kb-photo"],
  },
  {
    path: "/tools/army-agniveer-photo",
    primary: "army agniveer photo size",
    secondary: ["indian army agniveer photo size", "agniveer photo size", "agniveer signature size", "join indian army photo size", "agniveer photo resizer", "agniveer photo 20 kb"],
    intent: "application",
    supportedBy: ["/tools/application-photos", "/tools/agniveer-vayu-photo", "/tools/20kb-photo"],
  },
  {
    path: "/tools/agniveer-vayu-photo",
    primary: "agniveer vayu photo size",
    secondary: ["agniveervayu photo size", "air force agniveer photo size", "agniveer vayu signature size", "agniveer vayu thumb impression size", "agniveer slate photo", "agniveer vayu photo resizer"],
    intent: "application",
    supportedBy: ["/tools/application-photos", "/tools/afcat-photo", "/tools/thumb-impression-resizer"],
  },
  {
    path: "/tools/afcat-photo",
    primary: "afcat photo size",
    // Search Console, 28 days to 10 Dec 2026: "afcat passport size photo" (position 8, no clicks).
    secondary: ["afcat signature size", "afcat thumb impression size", "afcat photo and signature size", "afcat 01/2027 photo size", "afcat photo resizer", "afcat passport size photo"],
    intent: "application",
    supportedBy: ["/tools/application-photos", "/tools/thumb-impression-resizer", "/tools/signature-resizer"],
  },
  {
    path: "/tools/cuet-photo",
    primary: "cuet photo size",
    secondary: ["cuet signature size", "cuet ug photo size", "cuet photo and signature size", "cuet photo resizer", "cuet image size"],
    intent: "application",
    supportedBy: ["/tools/application-photos", "/tools/white-background-photo", "/tools/neet-photo"],
  },
  {
    path: "/tools/ctet-photo",
    primary: "ctet photo size",
    secondary: ["ctet signature size", "ctet photo and signature size", "ctet photo resize", "ctet photo size in kb"],
    intent: "application",
    supportedBy: ["/tools/application-photos", "/tools/resize-image-in-cm", "/tools/signature-resizer"],
  },
  {
    path: "/tools/up-police-photo",
    primary: "up police photo size",
    secondary: ["up police signature size", "up police constable photo size", "up police constable signature size", "upprpb signature size", "up police photo resize", "up police si photo size", "up police si signature size", "up police asi clerk photo size", "up police si confidential photo size"],
    intent: "application",
    supportedBy: ["/tools/application-photos", "/tools/140x60-signature", "/tools/signature-resizer"],
  },
  {
    path: "/tools/gujarat-police-photo",
    primary: "gujarat police photo size",
    // Google India autocomplete, 25 Nov 2026: "gujarat police photo and signature size", "gujarat police photo resizer",
    // "ojas photo size converter", "ojas photo resizer in kb", "ojas photo upload size".
    secondary: ["gujarat police photo and signature size", "gujarat police photo resizer", "ojas photo size", "ojas photo size converter", "ojas photo resizer in kb", "ojas photo upload size", "lrd photo size", "lokrakshak photo size", "gujarat police psi photo size", "gujarat police bharti photo size"],
    intent: "application",
    supportedBy: ["/tools/application-photos", "/tools/up-police-photo", "/tools/signature-resizer"],
  },
  {
    path: "/tools/uksssc-photo",
    primary: "uksssc photo size",
    // Google India autocomplete, 26 Nov 2026: "uksssc photo and signature size", "uksssc photo resizer online", "uksssc thumb impression".
    secondary: ["uksssc photo and signature size", "uksssc photo resizer", "uksssc signature size", "uksssc thumb impression", "uttarakhand police constable photo", "uksssc constable photo size", "uksssc si signature size"],
    intent: "application",
    supportedBy: ["/tools/application-photos", "/tools/thumb-impression-resizer", "/tools/aadhaar-front-and-back"],
  },
  {
    path: "/tools/india-post-gds-photo",
    primary: "gds photo size",
    secondary: ["india post gds photo size", "gds signature size", "gds photo and signature size", "india post gds signature size", "gds photo resize"],
    intent: "application",
    supportedBy: ["/tools/application-photos", "/tools/white-background-photo", "/tools/signature-resizer"],
  },
  {
    path: "/tools/mht-cet-photo",
    primary: "mht cet photo size",
    secondary: ["mht cet photo size in kb", "mht cet photo requirements", "mht cet photo resize", "mht cet 2x2 photo", "mht cet photo upload size"],
    intent: "application",
    supportedBy: ["/tools/application-photos", "/tools/white-background-photo", "/tools/jee-main-photo"],
  },
  {
    path: "/tools/kcet-photo",
    primary: "kcet photo size",
    secondary: ["kcet signature size", "kcet photo and signature size", "kcet photo size in kb", "ugcet photo size", "kcet photo resize"],
    intent: "application",
    supportedBy: ["/tools/application-photos", "/tools/50kb-photo", "/tools/signature-maker"],
  },
  {
    path: "/tools/kerala-psc-photo",
    primary: "kerala psc photo",
    // Google India autocomplete, 5 Dec 2026: "kerala psc photo name and date", "kerala psc photo editor", "kerala psc photo size", "kerala psc photo upload instructions".
    secondary: ["kerala psc photo size", "kerala psc photo with name and date", "kerala psc photo name and date", "kerala psc photo editor", "kerala psc signature size", "kerala psc photo upload", "psc photo size"],
    intent: "application",
    supportedBy: ["/tools/add-name-and-date-on-photo", "/tools/application-photos", "/tools/signature-resizer"],
  },
  {
    path: "/tools/tnpsc-photo",
    primary: "tnpsc photo size",
    // Google India autocomplete, 7 Dec 2026: "tnpsc photo compressor", "tnpsc photo date and name", "tnpsc group 4 photo and signature size", "tnpsc otr photo size".
    secondary: ["tnpsc photo and signature size", "tnpsc photo compressor", "tnpsc photo date and name", "tnpsc photo editor", "tnpsc signature size", "tnpsc signature compressor", "tnpsc group 4 photo and signature size", "tnpsc otr photo size", "tnpsc photo size in pixels"],
    intent: "application",
    supportedBy: ["/tools/add-name-and-date-on-photo", "/tools/application-photos", "/tools/kerala-psc-photo"],
  },
  {
    path: "/tools/bpsc-photo",
    primary: "bpsc photo size",
    // Google India autocomplete, 7 Dec 2026: "bpsc photo and signature size", "bpsc signature size in kb", "bpsc photo resizer", "bpsc otr registration".
    secondary: ["bpsc photo and signature size", "bpsc signature size", "bpsc signature size in kb", "bpsc photo resizer", "bpsc signature resizer", "bpsc otr photo size", "bpsc aedo photo size", "bpsc photo upload size"],
    intent: "application",
    supportedBy: ["/tools/application-photos", "/tools/live-photo-practice", "/tools/signature-resizer"],
  },
  {
    path: "/tools/uppsc-photo",
    primary: "uppsc photo size",
    // Search Console: "uppsc photo and signature size" at position 73 with no page (28 days to 2 Dec 2026). Google India
    // autocomplete, 8 Dec 2026: "uppsc photo resizer", "uppsc signature size", "uppsc otr photo size", "uppsc ro photo size".
    secondary: ["uppsc photo and signature size", "uppsc photo resizer", "uppsc signature size", "uppsc otr photo size", "uppsc photo and signature resize online", "uppsc signature format", "uppsc ro photo size"],
    intent: "application",
    supportedBy: ["/tools/application-photos", "/tools/upsssc-photo", "/tools/resize-image-in-cm"],
  },
  {
    path: "/tools/rsmssb-photo",
    primary: "rsmssb photo size",
    // Google India autocomplete, 8 Dec 2026: "rsmssb photo size", "rsmssb signature size", "rssb photo size".
    secondary: ["rsmssb signature size", "rssb photo size", "rsmssb photo and signature size", "rajasthan patwari photo size", "rssb signature size"],
    intent: "application",
    supportedBy: ["/tools/application-photos", "/tools/resize-image-in-cm", "/tools/signature-resizer"],
  },
  {
    path: "/tools/mpsc-photo",
    primary: "mpsc photo size",
    // Google India autocomplete, 8 Dec 2026: "mpsc photo and signature size", "mpsc photo size in pixels", "mpsc signature size", "mpsc photo background".
    secondary: ["mpsc photo and signature size", "mpsc photo size in pixels", "mpsc signature size", "mpsc signature size in pixels", "mpsc photo size converter", "mpsc profile photo size", "mpsc photo background"],
    intent: "application",
    supportedBy: ["/tools/application-photos", "/tools/photo-background-changer", "/tools/resize-image-in-cm"],
  },
  {
    path: "/tools/kea-photo",
    primary: "kea fda sda photo",
    secondary: ["kea fda sda photo size", "kea photo size", "kea signature size", "kea fda photo and signature size", "karnataka sda photo size"],
    intent: "application",
    supportedBy: ["/tools/application-photos", "/tools/white-background-photo", "/tools/signature-resizer"],
  },
  {
    path: "/tools/indian-bank-photo",
    primary: "indian bank apprentice photo",
    secondary: ["indian bank apprentice photo size", "indian bank photo and signature size", "indian bank signature size", "indian bank apprentice declaration", "indian bank thumb impression size"],
    intent: "application",
    supportedBy: ["/tools/application-photos", "/tools/ibps-photo", "/tools/signature-resizer"],
  },
  {
    path: "/tools/nabard-photo",
    primary: "nabard photo size",
    secondary: ["nabard grade a photo size", "nabard signature size", "nabard photo and signature size", "nabard declaration size", "nabard thumb impression size", "nabard photo resizer"],
    intent: "application",
    supportedBy: ["/tools/application-photos", "/tools/rbi-photo", "/tools/thumb-impression-resizer"],
  },
  {
    path: "/tools/rbi-photo",
    primary: "rbi photo size",
    // Google India autocomplete, 5 Dec 2026: "rbi photo and signature size", "rbi grade b photo size", "rbi signature size", "rbi declaration size".
    secondary: ["rbi photo and signature size", "rbi signature size", "rbi grade a photo size", "rbi grade b photo size", "rbi declaration size", "rbi declaration format", "rbi assistant photo size", "rbi photo resizer"],
    intent: "application",
    supportedBy: ["/tools/application-photos", "/tools/ibps-photo", "/tools/thumb-impression-resizer"],
  },
  {
    path: "/tools/rrc-apprentice-photo",
    // Search Console, 7 Oct – 3 Nov 2026: "railway signature size in pixels" (11), "rrb photo resizer".
    primary: "railway apprentice photo size",
    secondary: ["rrc cr apprentice photo size", "central railway apprentice photo and signature size", "rrc apprentice signature size"],
    intent: "application",
    supportedBy: ["/tools/application-photos", "/tools/rrb-photo", "/tools/resize-image-in-cm"],
  },
  {
    path: "/tools/image-upscaler",
    primary: "image upscaler",
    secondary: ["upscale image", "image upscaler free", "enlarge image", "upscale image 2x", "upscale image 4x", "increase image resolution"],
    intent: "tool",
    supportedBy: ["/tools/image-resizer", "/tools/image-size-increase", "/tools/image-quality-enhancer"],
  },
  {
    path: "/tools/image-size-increase",
    primary: "increase image size",
    secondary: ["photo size increase", "image size increase", "image size increaser", "increase image size in kb", "increase photo size in kb", "increase image dimensions", "increase file size of image"],
    intent: "tool",
    supportedBy: ["/tools/image-upscaler", "/tools/resize-image-to-kb", "/tools/image-resizer"],
  },
  {
    path: "/tools/image-quality-enhancer",
    primary: "image quality enhancer",
    secondary: ["enhance image quality", "improve image quality", "improve photo quality", "photo enhancer"],
    intent: "tool",
    supportedBy: ["/tools/image-upscaler", "/tools/image-size-increase", "/tools/background-remover"],
  },
  {
    path: "/tools/background-remover",
    primary: "background remover",
    secondary: ["image background remover", "remove background from image", "background remover free", "background remover online", "online background remover", "photo background remove", "photo background", "transparent background", "remove background online", "free background remover"],
    intent: "tool",
    supportedBy: ["/tools/image-quality-enhancer", "/tools/png-to-jpg"],
  },
  {
    path: "/tools/photo-to-pdf",
    primary: "photo to pdf",
    secondary: ["image to pdf", "convert image to pdf", "images to pdf", "combine photos into pdf", "photo to pdf converter", "photo to pdf under 200kb", "image to pdf converter under 500kb"],
    intent: "tool",
    supportedBy: ["/tools/jpg-to-pdf", "/tools/merge-images"],
  },
  {
    path: "/tools/jpg-to-pdf",
    primary: "jpg to pdf",
    // Search Console, 28 days to 22 Nov 2026: "jpg to pdf under 1 mb" (position 8), "jpg to pdf 150 kb".
    secondary: ["jpg to pdf converter", "jpeg to pdf", "convert jpg to pdf", "jpg to pdf under 200kb", "jpg to pdf 100 kb", "jpg to pdf under 500kb", "jpg to pdf under 1 mb", "jpg to pdf 150 kb"],
    intent: "tool",
    supportedBy: ["/tools/photo-to-pdf", "/tools/jpeg-to-jpg", "/tools/jpg-to-png"],
  },
  {
    path: "/tools/merge-images",
    primary: "merge images",
    secondary: ["combine images", "merge photos", "combine photos into one image", "combine photos online", "photo joiner", "image joiner", "image combiner", "join images online"],
    intent: "tool",
    supportedBy: ["/tools/photo-to-pdf", "/tools/image-cropper"],
  },
  {
    path: "/tools/aadhaar-front-and-back",
    primary: "aadhaar front and back in one page",
    // Search Console, 7 Oct – 3 Nov 2026: "aadhar combine photo" (40), "two photo in one page", "2 images in one", "images in one page".
    secondary: ["aadhar card front and back in one page", "aadhar combine photo", "two photo in one page", "2 images in one page", "front and back in one pdf", "id card front and back in one page"],
    intent: "tool",
    supportedBy: ["/tools/merge-images", "/tools/photo-to-pdf", "/tools/compress-pdf"],
  },
  {
    path: "/tools/merge-photo-and-signature",
    primary: "merge photo and signature",
    // Google India autocomplete, 30 Oct 2026: "merge photo and signature online / jpg / passport size", "photo signature joiner online free".
    secondary: ["photo and signature joiner", "photo signature joiner", "merge photo and signature online", "photo and signature in one image", "combine photo and signature", "join photo and signature"],
    intent: "tool",
    supportedBy: ["/tools/merge-images", "/tools/signature-resizer", "/tools/application-photos"],
  },
  {
    path: "/tools/add-name-and-date-on-photo",
    primary: "add name and date on photo",
    // Google India autocomplete, 30 Oct 2026: "add name and date on photo for psc", "kerala psc photo name and date".
    secondary: ["name and date on photo", "photo with name and date", "add name and date on photo online", "photo with name and date for psc"],
    intent: "tool",
    supportedBy: ["/tools/merge-photo-and-signature", "/tools/passport-photo-resizer", "/tools/application-photos"],
  },
  {
    path: "/tools/change-image-dpi",
    primary: "change dpi of image",
    // Google India autocomplete, 30 Oct 2026: "change dpi to 200", "300 dpi converter", "change dpi and size of image online".
    secondary: ["change image dpi", "dpi converter", "300 dpi converter", "change dpi to 300", "change dpi to 200", "check image dpi", "dpi checker", "check ppi of image online"],
    intent: "tool",
    supportedBy: ["/tools/resize-image-in-cm", "/tools/resize-jpg", "/tools/passport-photo-resizer"],
  },
  {
    path: "/tools/resize-image-in-cm",
    primary: "resize image in cm",
    // Google India autocomplete, 30 Oct 2026: "resize image in cm and kb", "photo size 3.5 x 4.5 cm 50 kb", "resize image in cm 6cm x 2cm".
    secondary: ["resize image in mm", "resize image in inches", "resize image in cm and kb", "photo resize in mm", "photo size in cm", "3.5 x 4.5 cm photo"],
    intent: "tool",
    supportedBy: ["/tools/change-image-dpi", "/tools/image-resizer", "/tools/passport-photo-resizer"],
  },
  {
    path: "/tools/photo-background-changer",
    primary: "photo background change",
    // Google India autocomplete, 22 Nov 2026: "photo background change online free", "photo background changer",
    // "blue background photo passport size", "blue background photo editor".
    secondary: ["photo background changer", "change photo background", "photo background change online free", "blue background photo", "blue background photo editor", "blue background photo passport size", "change background colour of photo", "red background photo"],
    intent: "tool",
    supportedBy: ["/tools/white-background-photo", "/tools/background-remover"],
  },
  {
    path: "/tools/white-background-photo",
    primary: "white background photo",
    // Google India autocomplete, 30 Oct 2026: "change photo background to white online free", "white background photo editor free".
    secondary: ["change photo background to white", "white background photo editor", "change background to white", "photo background white", "white background photo online"],
    intent: "tool",
    supportedBy: ["/tools/background-remover", "/tools/passport-photo", "/tools/add-name-and-date-on-photo"],
  },
  {
    path: "/tools/jpeg-to-jpg",
    primary: "jpeg to jpg",
    secondary: ["jpeg to jpg converter", "convert jpeg to jpg", "jpeg file to jpg", "jfif to jpg"],
    intent: "tool",
    supportedBy: ["/tools/jpg-to-png", "/tools/jpg-to-pdf"],
  },
  {
    path: "/tools/mb-to-kb-converter",
    primary: "mb to kb converter",
    secondary: ["mb to kb", "kb converter", "convert mb to kb", "kb to mb", "file size converter"],
    intent: "tool",
    supportedBy: ["/tools/resize-image-to-kb"],
  },
  {
    path: "/tools/pdf-tools",
    primary: "pdf tools",
    secondary: ["free online pdf tools", "online pdf tools", "pdf tools online free"],
    intent: "hub",
    supportedBy: ["/tools", "/tools/word-to-pdf", "/tools/pdf-to-word", "/tools/merge-pdf", "/tools/compress-pdf", "/tools/pdf-to-jpg"],
  },
  {
    path: "/tools/word-to-pdf",
    primary: "word to pdf",
    secondary: ["word to pdf converter", "docx to pdf", "convert docx to pdf online", "convert word to pdf", "free word to pdf converter"],
    intent: "tool",
    supportedBy: ["/tools/pdf-tools", "/tools/pdf-to-word", "/tools/merge-pdf"],
  },
  {
    path: "/tools/pdf-to-word",
    primary: "pdf to word",
    secondary: ["pdf to word converter", "pdf to docx", "pdf to docx online", "convert pdf to editable word", "convert pdf to word"],
    intent: "tool",
    supportedBy: ["/tools/pdf-tools", "/tools/word-to-pdf", "/tools/merge-pdf"],
  },
  {
    path: "/tools/merge-pdf",
    primary: "merge pdf",
    secondary: ["merge pdf files online", "combine pdf files", "combine pdf", "join pdf files", "join multiple pdfs into one", "pdf merger", "merge pdf under 200kb", "merge pdf under 1mb"],
    intent: "tool",
    supportedBy: ["/tools/pdf-tools", "/tools/jpg-to-pdf", "/tools/photo-to-pdf", "/tools/word-to-pdf"],
  },
  {
    path: "/tools/compress-pdf-to-100kb",
    primary: "compress pdf to 100kb",
    // Search Console, 7 days to 5 Dec 2026: "pdf reducer 100 kb" (a click at 6.7), "pdf size reducer 100 kb" (7.4).
    secondary: ["reduce pdf size to 100kb", "pdf size reducer 100kb", "compress pdf to 100kb on phone", "pdf reducer 100 kb", "resize pdf to 100kb", "less than 100kb pdf", "pdf under 100kb"],
    intent: "file-size",
    supportedBy: ["/tools/compress-pdf", "/tools/pdf-tools"],
  },
  {
    path: "/tools/compress-pdf-to-50kb",
    primary: "compress pdf to 50kb",
    // Google India autocomplete, 28 Nov 2026: "compress pdf to 50kb", "pdf compressor 50kb", "compress pdf to 50kb to 100kb".
    secondary: ["pdf compressor 50kb", "reduce pdf size to 50kb", "compress pdf below 50kb", "compress pdf to 50kb to 100kb"],
    intent: "file-size",
    supportedBy: ["/tools/compress-pdf", "/tools/pdf-tools"],
  },
  {
    path: "/tools/compress-pdf-to-200kb",
    primary: "compress pdf to 200kb",
    secondary: ["reduce pdf size to 200kb", "pdf size reducer 200kb", "compress certificate pdf to 200kb"],
    intent: "file-size",
    supportedBy: ["/tools/compress-pdf", "/tools/pdf-tools"],
  },
  {
    path: "/tools/compress-pdf-to-300kb",
    primary: "compress pdf to 300kb",
    // Google India autocomplete, 28 Nov 2026: "compress pdf to 300kb free", "pdf size reducer 300kb", "...without losing quality".
    secondary: ["pdf size reducer 300kb", "compress pdf to 300kb online free", "reduce pdf size to 300kb", "compress pdf to 300kb without losing quality"],
    intent: "file-size",
    supportedBy: ["/tools/compress-pdf", "/tools/pdf-tools"],
  },
  {
    path: "/tools/compress-pdf-to-500kb",
    primary: "compress pdf to 500kb",
    // Search Console, 28 days to 22 Nov 2026: "pdf compressor 500 kb" (a click at position 22).
    secondary: ["reduce pdf size to 500kb", "compress resume pdf to 500kb", "reduce multi page pdf size", "pdf compressor 500 kb", "resize pdf to 500kb"],
    intent: "file-size",
    supportedBy: ["/tools/compress-pdf", "/tools/pdf-tools"],
  },
  {
    path: "/tools/compress-pdf-to-1mb",
    primary: "compress pdf to 1mb",
    // Search Console, 28 days to 22 Nov 2026: "compress pdf to 1mb free", "compress pdf file below 1mb", "1 mb pdf converter".
    secondary: ["reduce pdf size to 1mb", "compress pdf under 1mb", "compress pdf to 1mb for email", "compress pdf to 1mb free", "compress pdf file below 1mb", "1 mb pdf converter", "pdf converter below 1 mb", "pdf less than 1mb", "pdf under 1 mb", "resize pdf to 1mb", "pdf reducer 1 mb"],
    intent: "file-size",
    supportedBy: ["/tools/compress-pdf", "/tools/pdf-tools"],
  },
  {
    path: "/tools/compress-pdf-to-2mb",
    primary: "compress pdf to 2mb",
    // Google India autocomplete, 28 Nov 2026: "compress pdf to 2mb free", "reduce pdf size to 2 mb online free".
    secondary: ["reduce pdf size to 2mb", "compress pdf to 2mb free", "reduce pdf size to 2 mb online free", "pdf compressor 2mb"],
    intent: "file-size",
    supportedBy: ["/tools/compress-pdf", "/tools/pdf-tools"],
  },
  {
    path: "/tools/photo-to-pdf-in-kb",
    primary: "photo to pdf in kb",
    // Google India autocomplete, 28 Nov 2026: "photo to pdf in kb", "image to pdf in kb", "photo to pdf in 300 kb", "jpg to pdf 300 kb".
    secondary: ["image to pdf in kb", "photo to pdf in 200kb", "photo to pdf in 300 kb", "photo to pdf in 100 kb", "photo to pdf in 150 kb", "image to pdf in kb size", "jpg to pdf 300 kb"],
    intent: "file-size",
    supportedBy: ["/tools/photo-to-pdf", "/tools/jpg-to-pdf", "/tools/pdf-tools"],
  },
  {
    path: "/tools/document-scanner",
    primary: "document scanner online",
    secondary: ["scan document to pdf", "camscanner alternative", "online document scanner free", "phone photo to scanned pdf", "scan certificate to pdf"],
    intent: "tool",
    supportedBy: ["/tools/pdf-tools", "/tools/photo-to-pdf", "/tools/compress-pdf"],
  },
  {
    path: "/tools/compress-pdf",
    primary: "compress pdf",
    // Google India autocomplete, 18 Oct 2026: KB targets dominate ("compress pdf to 200kb", "pdf size reducer in kb").
    secondary: ["pdf size reducer", "reduce pdf size", "compress pdf online", "pdf compressor"],
    intent: "file-size",
    supportedBy: ["/tools/pdf-tools", "/tools/merge-pdf", "/tools/pdf-to-jpg", "/tools/jpg-to-pdf"],
  },
  {
    path: "/tools/pdf-to-jpg",
    primary: "pdf to jpg",
    secondary: ["pdf to jpg converter", "convert pdf to jpg", "pdf to image", "pdf to jpg converter 100 kb", "pdf to jpg high quality"],
    intent: "tool",
    supportedBy: ["/tools/pdf-tools", "/tools/jpg-to-pdf", "/tools/compress-pdf", "/tools/pdf-to-word"],
  },
  // Added 31 Oct 2026 from Google India autocomplete (docs/competitor-analysis-2026-10.md §21).
  {
    path: "/tools/pdf-to-png",
    primary: "pdf to png",
    secondary: ["pdf to png converter", "convert pdf to png", "pdf to png high quality", "pdf to png converter online", "pdf to png online"],
    intent: "tool",
    supportedBy: ["/tools/pdf-tools", "/tools/pdf-to-jpg"],
  },
  {
    path: "/tools/signature-maker",
    primary: "online signature maker",
    secondary: ["signature maker", "create signature online", "draw signature online", "signature generator", "signature creator", "handwritten signature maker"],
    intent: "tool",
    supportedBy: ["/tools/signature-resizer", "/tools/transparent-signature"],
  },
  {
    path: "/tools/whatsapp-dp-without-crop",
    primary: "whatsapp dp without crop",
    // Google India autocomplete, 17 Nov 2026.
    secondary: ["full dp for whatsapp", "whatsapp dp size converter", "whatsapp dp maker", "full size dp for whatsapp", "resize photo for whatsapp dp", "whatsapp dp without crop online free"],
    intent: "tool",
    supportedBy: ["/tools/instagram-image-resizer", "/tools/circle-crop"],
  },
  {
    path: "/tools/instagram-dp-without-crop",
    primary: "instagram dp size",
    // Google India autocomplete, 17 Nov 2026.
    secondary: ["instagram dp size converter", "instagram dp size maker", "instagram profile picture size", "resize image for instagram dp without cropping", "instagram dp without crop"],
    intent: "tool",
    supportedBy: ["/tools/whatsapp-dp-without-crop", "/tools/instagram-image-resizer"],
  },
  {
    path: "/tools/telegram-dp-without-crop",
    primary: "telegram dp size",
    secondary: ["telegram dp size converter", "telegram profile picture size", "telegram dp size converter online", "telegram dp without crop"],
    intent: "tool",
    supportedBy: ["/tools/whatsapp-dp-without-crop", "/tools/circle-crop"],
  },
  {
    path: "/tools/transparent-signature",
    primary: "transparent signature",
    secondary: ["transparent signature maker", "transparent signature png", "transparent signature online", "remove background from signature", "signature background remover", "signature png maker"],
    intent: "tool",
    supportedBy: ["/tools/signature-resizer", "/tools/merge-photo-and-signature"],
  },
  {
    path: "/tools/circle-crop",
    primary: "circle crop",
    secondary: ["circle crop image", "crop image in circle", "round image crop", "circle cropper", "round image png", "circle crop image with border"],
    intent: "tool",
    supportedBy: ["/tools/image-cropper"],
  },
  {
    path: "/tools/jpg-to-webp",
    primary: "jpg to webp",
    secondary: ["jpg to webp converter", "png to webp", "png to webp converter", "convert image to webp", "jpg to webp without losing quality", "jpg to webp compressor"],
    intent: "tool",
    supportedBy: ["/tools/webp-to-png", "/tools/jpg-to-png", "/tools/png-to-jpg"],
  },
  {
    path: "/tools/webp-to-png",
    primary: "webp to png",
    secondary: ["webp to png converter", "convert webp to png", "webp to png online", "webp to png transparent"],
    intent: "tool",
    supportedBy: ["/tools/webp-to-jpg", "/tools/jpg-to-webp"],
  },
  {
    path: "/tools/heic-to-png",
    primary: "heic to png",
    secondary: ["heic to png converter", "convert heic to png", "heic to png without losing quality", "iphone photo to png"],
    intent: "tool",
    supportedBy: ["/tools/heic-to-jpg"],
  },
];

/**
 * High-demand searches no current page should target, because the site has no
 * tool that does the job. Building a page for these without the feature would
 * be a thin page. Prioritised in docs/seo-architecture.md.
 */
export const UNSERVED_INTENTS = ["photo editor online"] as const;
