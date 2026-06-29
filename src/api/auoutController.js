class auoutController {
  async getter(ctx) {
    const result = ctx.request.query;
    console.log(result);

    ctx.body = {
      code: 200,
      data: result,
      msg: 'succeed',
    };
  }
  async poster(ctx) {
    const { body } = ctx.request; //取参数
    console.log(body);
    ctx.body = {
      code: 200,
      user: body,
      msg: 'succeed',
    };
  }
}
export default new auoutController();
