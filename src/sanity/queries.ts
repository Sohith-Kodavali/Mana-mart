import { defineQuery } from "next-sanity";

export const WEBSITE_CONTENT_QUERY = defineQuery(`{
  "settings": *[_type == "siteSettings" && _id == "siteSettings"][0]{brandName,tagline,announcement,footerMessage,footerNote},
  "home": *[_type == "homePage" && _id == "homePage"][0]{
    hero{eyebrow,title,emphasis,description,buttonLabel,footnote,footnoteEmphasis,imageCaption,image{asset,crop,hotspot,alt}},
    shop{eyebrow,title,emphasis,description},
    story{eyebrow,title,emphasis,description,points[]{_key,title,text}},
    monthly{eyebrow,title,emphasis,description,buttonLabel},
    faq{eyebrow,title,emphasis,items[]{_key,question,answer}},
    videos{title,description},closing{title,buttonLabel}
  },
  "products": *[_type == "productContent"][0...100]{_id,productId,note,description,allergenNote,image{asset,crop,hotspot,alt}},
  "videos": *[_type == "trustVideo" && visible == true] | order(sortOrder asc,_id asc)[0...12]{_id,title,caption,"videoUrl":coalesce(videoFile.asset->url,videoUrl),poster{asset,crop,hotspot,alt},"captionsUrl":captionsFile.asset->url}
}`);
