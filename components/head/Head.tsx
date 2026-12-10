import NextHead from "next/head"
import SchemaOrg from "./schema-org"

const websiteName = "ScreenSide"
const baseUrl = "https://screenside.be"
const title = `ScreenSide — Kevin Tassi’s digital practice`
const description =
  "Projects and notes from Kevin Tassi, working across code, product and entrepreneurship."
const facebookAppID = "1245595732188922"

const Head = () => (
  <>
    <NextHead>
      <title>{title}</title>
      <meta charSet="utf-8" />
      <meta
        content="width=device-width, initial-scale=1, user-scalable=yes"
        name="viewport"
      />
      <meta
        content="digital products, product engineering, software, entrepreneurship"
        name="keywords"
      />
      <meta content={description} name="description" />
      <meta name="author" content="Kevin Tassi" />
      <link href={baseUrl} rel="canonical" />
      <link rel="alternate" href={baseUrl} hrefLang="x-default" />
      <link rel="alternate" href={baseUrl} hrefLang="en" />
      <meta property="og:url" content={baseUrl} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="fb:app_id" content={facebookAppID} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:creator" content={websiteName} />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
    </NextHead>
    <SchemaOrg url={baseUrl} title={title} />
  </>
)

export default Head
