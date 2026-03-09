export default {
  port: 5173,
  fetch: (req) => {
    return new Response("Hello World!");
  },
};
