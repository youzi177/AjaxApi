import Router from 'koa-router';
import auoutController from '../../api/auoutController';

const router = new Router();

router.get('/get', auoutController.getter);
router.post('/post', auoutController.poster);

export default router;
