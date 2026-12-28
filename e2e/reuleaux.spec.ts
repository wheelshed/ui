import { pose, side, vertices, wheelFile } from "../apps/docs/src/docs/reuleaux";
import { expect, test } from "./fixture";

test("each contact lies on a jaw and the corresponding circular arc throughout a full turn", () => {
  let error = 0;
  for (let step = 0; step <= 1440; step++) {
    const angle = step / 4;
    const { x, y, contacts } = pose(angle);
    const rad = (angle * Math.PI) / 180;
    const centers = vertices.map((p) => ({
      x: x + p.x * Math.cos(rad) - p.y * Math.sin(rad),
      y: y + p.y * Math.cos(rad) + p.x * Math.sin(rad),
    }));
    contacts.forEach((contact, index) => {
      // A Reuleaux triangle is the intersection of three equal disks.
      const farthest = Math.max(
        ...centers.map((p) => Math.hypot(p.x - contact.x, p.y - contact.y)),
      );
      const normal = [-contact.y, contact.x, contact.y, -contact.x][index]!;
      error = Math.max(error, Math.abs(normal - side / 2), Math.abs(farthest - side));
    });
  }
  expect(error).toBeLessThan(1e-9);
  expect(wheelFile(41.25, 38.1)).toContain(pose(41.25).transform);
});
