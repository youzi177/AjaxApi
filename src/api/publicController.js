class publicController {
  async demo(ctx) {
    ctx.body = {
      data: 'hello,this is KoaApiTest',
      code: 200,
    };
  }
}
export default new publicController();
