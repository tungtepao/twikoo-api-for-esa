import { AutoRouter,cors,createResponse,status} from 'itty-router';
import {demoRouter}  from './demo/controller';
import {twikooRouter}  from './twikoo/controller';



export const json = createResponse('application/json', JSON.stringify)

const corsOptions = {
  origins: [
    'https://iqiu.fans',
    'https://demo.iqiu.fans',
    'https://twikoo.iqiu.fans'
  ],
  allowMethods: ['GET', 'POST','OPTIONS'],
  allowHeaders: ['X-CSRF-Token','X-Requested-With','Accept','Accept-Version','Content-Length','Content-MD5','Content-Type','Date','X-Api-Version'],
  maxAge: 86400,
  Vary:"Origin",
  credentials: true as const
};

const options: ResponseInit = {
  headers: {
    'Access-Control-Allow-Origin': 'https://demo.iqiu.fans',
    'Access-Control-Allow-Methods': 'POST,OPTIONS,GET',
    'Access-Control-Allow-Headers': 'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version',
    'Access-Control-Max-Age': '86400',
    'Access-Control-Allow-Credentials': 'true'
  }
};

const { preflight, corsify } = cors(corsOptions);

const defaultRouter = AutoRouter({before: [preflight],finally: [corsify],});
//const defaultRouter = AutoRouter();

defaultRouter
.all('/demo/*',demoRouter.fetch)
.get('/', () => json({Message:'Welcome to my kwioo api for esa'}))
.post('/',twikooRouter.fetch)
.options('/',() =>status(204))
.options('/comments',() =>status(204)) //status(204,options
.post('/comments',twikooRouter.fetch);


export default {
  fetch: defaultRouter.fetch
};