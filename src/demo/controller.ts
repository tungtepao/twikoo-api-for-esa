import { DemoService } from './service';
import { AutoRouter , withContent,withParams ,createResponse } from 'itty-router'

export const demoRouter = AutoRouter({base:'/demo'});
export const json = createResponse('application/json', JSON.stringify)

const us = new DemoService();

//const router = AutoRouter();

demoRouter.get('/getbyid/:demoid',withParams, ({demoid}:any) => {
    
  console.log("demoid:",demoid)

  return us.getUser(demoid);
 //  return json(us.getUser(demoid));
  //return json({hello:"world"});
   //return new Response('Ready from demo', { status: 200 })
  })
  .get('/keys',()=>us.listKey());


//export default router