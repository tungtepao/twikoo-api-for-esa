import { ConfigReponse, EVENT_TYPE, EventData, RES_CODE } from '../types';
//import { DemoService } from './service';
import { AutoRouter, withContent, withParams, createResponse, cors, Router } from 'itty-router'
import { getCommet, getConfig, getViewsCount, saveComment } from './service';


const corsOptions = {
  origins: [
    'https://iqiu.fans',
    'https://demo.iqiu.fans',
    'https://twikoo.iqiu.fans'
  ],
  allowMethods: ['GET', 'POST','OPTIONS'],
  allowHeaders: ['X-CSRF-Token','X-Requested-With','Accept','Accept-Version','Content-Length','Content-MD5','Content-Type','Date','X-Api-Version'],
  maxAge: 600,
  credentials: true as const
} ;

const { preflight, corsify } = cors(corsOptions);
//export const twikooRouter = AutoRouter();
export const twikooRouter = AutoRouter({ before: [preflight], finally: [corsify], });

const options: ResponseInit = {
  headers: {
    'Access-Control-Allow-Origin': 'https://demo.iqiu.fans',
    'Access-Control-Allow-Methods': 'POST',
    'Access-Control-Allow-Headers': 'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version',
    'Access-Control-Max-Age': '600',
    'Access-Control-Allow-Credentials': 'true'
  }
};

export const json = createResponse('application/json', JSON.stringify)

//const us = new DemoService();

//const router = AutoRouter();

twikooRouter.post('/', withContent, async ({ content }) => {
  // itty-router  will be parse request.content as JSON
  const eventData: EventData = content;
  console.log("content:", eventData)
  const eventTypeEnum: EVENT_TYPE = EVENT_TYPE[eventData.event as keyof typeof EVENT_TYPE];

  let rtn
  switch (eventTypeEnum) {
    case EVENT_TYPE.GET_CONFIG:
      rtn = await getConfig(eventData);
      break;
    case EVENT_TYPE.COMMENT_GET:
      rtn = await getCommet(eventData);
      break;
    case EVENT_TYPE.COMMENT_SUBMIT:
      rtn = await saveComment(eventData);
      break;
    case EVENT_TYPE.COUNTER_GET:
      rtn = await getViewsCount(eventData);
      break;
    default:
      rtn = eventData
      break;
  }
  return rtn;
  //return json(rtn);
//    return json(rtn,options);

}).post('/comments', withContent, async ({ content }) => {
  const eventData: EventData = content;
  console.log("content:", eventData)
  const rtn = await saveComment(eventData);
 // return json(rtn,options);
 return rtn;
});


//export default router