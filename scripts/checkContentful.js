const { createClient } = require('contentful');
const space = process.env.VITE_CONTENTFUL_SPACE_ID || 'as9x498jg88z';
const token = process.env.VITE_CONTENTFUL_ACCESS_TOKEN || 'vL3VD_f0gDHEZiX37JSp_MvQTqh7qUMB1-5bBWHX6H0';
const client = createClient({ space, accessToken: token });

(async ()=>{
  try{
    const res = await client.getEntries({ content_type: 'parfume' });
    console.log('Found', res.items.length, 'entries');
    res.items.slice(0,5).forEach((i, idx)=>{
      console.log(idx+1, i.fields.name, '|', i.fields.price)
    })
    process.exit(0)
  }catch(err){
    console.error('Error fetching Contentful:', err.message)
    process.exit(1)
  }
})()
