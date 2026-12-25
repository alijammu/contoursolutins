const escape=value=>String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
export function applyBrandLayout(html,file,branding){
 if(branding.logoStyle==='network-upload')html=html.replace(/(<body\b[^>]*class=["'])([^"']*)/i,'$1$2 consort-network-identity');
 for(const [from,to] of [['/assets/consort-logo.svg',branding.logo],['/assets/consort-logo-light.svg',branding.lightLogo],['/assets/consort-icon.svg',branding.favicon]]){if(to)html=html.replaceAll('"'+from+'"','"'+to+'"');}
 const version=encodeURIComponent(branding.assetVersion||'');
 const asset=url=>url+(version?'?v='+version:'');
 for(const url of [branding.logo,branding.lightLogo,branding.favicon]){if(url)html=html.replaceAll('"'+url+'"','"'+asset(url)+'"');}
 html=html.replace(/<link\b[^>]*rel=["']apple-touch-icon["'][^>]*>/gi,'<link rel="apple-touch-icon" sizes="180x180" href="'+asset('/assets/apple-touch-icon.png')+'">');
 const tagline=escape(branding.tagline||'');
 if(!tagline)return html;
 if(file==='index.html'&&!html.includes('consort-tagline--hero')){
  html=html.replace(/(<header\b[^>]*\bvc_custom_1746537964021\b[^>]*>[\s\S]*?<\/h6>)/i,'$1<p class="consort-tagline consort-tagline--hero">'+tagline+'</p>');
 }
 if(!html.includes('consort-brand-signoff')){
  const signoff='<div class="consort-brand-signoff"><div class="container"><a class="consort-signoff-logo" href="/" aria-label="'+escape(branding.name)+' home"><img src="'+escape(asset(branding.lightLogo))+'" width="244" height="61" alt="'+escape(branding.name+(branding.logoIncludesTagline?' — '+branding.tagline:''))+'"></a><p class="consort-tagline consort-tagline--footer">'+tagline+'</p></div></div>';
  html=html.replace(/(<footer\b[^>]*\bid=["']footer["'][^>]*>)/i,'$1'+(branding.logoIncludesTagline?signoff.replace(/<p class="consort-tagline consort-tagline--footer">[\s\S]*?<\/p>/,''):signoff));
 }
 return html;
}
