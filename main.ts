// export function handler(req: Request): Response {
//   const url = new URL(req.url);
// 
//   if (url.pathname === "/api") {
//     return Response.json({
//       message: "Hello, world!",
//       time: new Date().toISOString(),
//     });
//   }
// 
//   return new Response("<h1>Welcome to Deno!</h1>", {
//     headers: { "content-type": "text/html" },
//   });
// }

//if (import.meta.main) {
//  Deno.serve(handler);
//}
import CubeParts from "./common/cube-parts.ts"
import type { Body } from "./common/cube-parts.ts";
const cube = new CubeParts(1);
["hex","oct","tet","res"].forEach(q => {
  console.log(`${"-".repeat(10)} ${q} ${"-".repeat(10)}`);
  console.log("VOLUME:");
  cube.volume( q as Body).print;
  console.log("AREAS:");
  cube.faceAreas( q as Body).print;
  console.log("VERTICES:");
  cube.vertices( q as Body).print;
  console.log("CENTERS:");
  cube.centers( q as Body ).print;
});
//cube.volume( "res" ).print;      // "λ³/24"
//cube.faceAreas( "res" ).print;   // [ "λ²/4", "λ²/4", "√3·λ²/8", "√3·λ²/8" ]
//cube.centers( "tet" )[0].print;  // [ "-λ/4", "-λ/4", "-λ/4" ]
//
//cube.setCenter( 0, 0, 0 ).print;
//cube.setRotation( 0, 0, 0 ).print;
//cube.vertices( "oct" )[0][0].print; // [ "10 - √2·λ/4", "-√2·λ/4", 0 ]
//
//cube.setLambda( 5040 ).print;
//cube.vertices( "oct" )[0][0].print; // [ "10 - 1260√2", "-1260√2", 0 ]
//cube.volume( "res" ).print;
