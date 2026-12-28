const escape=value=>String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
function replaceDiv(html,pattern,replacement=''){
 const match=pattern.exec(html);if(!match)return html;
 const tags=/<\/?div\b[^>]*>/gi;tags.lastIndex=match.index;let depth=0,tag;
 while((tag=tags.exec(html))){depth+=tag[0].startsWith('</')?-1:1;if(!depth)return html.slice(0,match.index)+replacement+html.slice(tags.lastIndex);}
 return html;
}
export function applyBrandLayout(html,file,branding){
 html=replaceDiv(html,/<div class="topbar\b[^"]*"[^>]*>/i);
 html=html.replace(/\swith-topbar(?:-mobile)?(?=[\s"])/g,'');
 for(const id of ['redux-social-icons-display-1','kd-banner-1'])html=replaceDiv(html,new RegExp('<div id="'+id+'"[^>]*>','i'));
 if(file==='index.html')html=replaceDiv(html,/<div\b[^>]*class="[^"]*\bvc_custom_1713539062367\b[^"]*"[^>]*>/i);
 html=html.replace(/(<a\b[^>]*href="\/"[^>]*)(>\s*<span class="vc_icon_element-icon fas fa-home")/g,'$1 aria-label="Home"$2');
 if(branding.logoStyle==='network-upload')html=html.replace(/(<body\b[^>]*class=["'])([^"']*)/i,'$1$2 consort-network-identity');
 for(const [from,to] of [['/assets/consort-logo.svg',branding.logo],['/assets/consort-logo-light.svg',branding.lightLogo],['/assets/consort-icon.svg',branding.favicon]]){if(to)html=html.replaceAll('"'+from+'"','"'+to+'"');}
 const version=encodeURIComponent(branding.assetVersion||'');
 const asset=url=>url+(version?'?v='+version:'');
 for(const url of [branding.logo,branding.lightLogo,branding.favicon]){if(url)html=html.replaceAll('"'+url+'"','"'+asset(url)+'"');}
 html=html.replace(/<link\b[^>]*rel=["']apple-touch-icon["'][^>]*>/gi,'<link rel="apple-touch-icon" sizes="180x180" href="'+asset('/assets/apple-touch-icon.png')+'">');
 const tagline=escape(branding.tagline||'');
 if(!tagline)return html;
 const nav=(title,links)=>'<nav class="consort-footer-nav" aria-label="Footer '+title+'"><h2>'+title+'</h2><ul>'+links.map(([name,url])=>'<li><a href="'+url+'">'+name+'</a></li>').join('')+'</ul></nav>';
 const companyLinks=[['Home','/'],['Company','/pages/company/'],['Services','/pages/services/'],['Sectors','/pages/sectors/']];
 const resourceLinks=[['Careers','/pages/careers/'],['Contact','/pages/contact-creative/'],['Enter the Hub','/pages/engineer/'],['Blog','/blog/']];
 html=html.replace(/<footer\b[^>]*\bid=["']footer["'][^>]*>[\s\S]*?<\/footer>/i,old=>{
  const copyright=old.match(/©[^<]+/)?.[0].trim()||escape(branding.name);
  return '<footer id="footer" class="consort-footer"><div class="consort-footer-inner"><div class="consort-footer-brand"><a href="/" aria-label="'+escape(branding.name)+' home"><img src="'+escape(asset(branding.lightLogo))+'" width="280" height="112" alt="'+escape(branding.name+' — '+branding.tagline)+'" loading="lazy" decoding="async"></a><p>IT services across EMEA and APAC.</p></div>'+nav('Company',companyLinks)+nav('Resources',resourceLinks)+'</div><div class="consort-footer-bottom"><p>'+copyright+'</p><nav aria-label="Legal"><a href="/pages/terms-and-conditions/">Terms and Conditions</a><a href="/pages/privacy-policy/">Privacy Policy</a></nav></div></footer>';
 });
 return html;
}
