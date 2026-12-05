export default async (req,res)=>{
  const {reqHandler} = await import('../dist/QuickBuckv2/server/server.mjs');
  return reqHandler(req,res);
}
