import dayjs from 'dayjs';
import { canvases } from './http';
import { v4 as uuidv4 } from 'uuid';

export async function getCanvases(params) {
  const payload =  Object.assign({
    _sort : 'updateDt', _order: 'desc'
  },
  params
  )
  const {data} = await canvases.get('/',{params : payload});
  return data;
}

export function createCanvases(){
  const newCanvas = {title: uuidv4().substring(0, 4) + '_새로운 린 캔버스', "updateDt" : dayjs().format('YYYY-MM-DD HH:mm:ss'), "type" :"신규" }
  return canvases.post('/', newCanvas)
}

export async function deleteCanvas(id) {
  await canvases.delete(`/${id}`)
}

export async function getCanvasById(id) {
  const {data} =  await canvases.get(`${id}`);
  return data;
}

export async function updateTitleId(id, title) {
  canvases.patch(`/${id}`, {title})
}

export async function updateCanvasd(id, canvas){
  await canvases.put(`${id}`, canvas);
}