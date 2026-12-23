import type { Meta, StoryObj } from "@storybook/react-vite";

import { Badge, BadgeSkeleton } from "../../../components/badge/index.js";
import { TextSkeleton } from "../../../components/skeleton/index.js";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  TableRowSkeleton,
} from "../../../components/table/index.js";

const header = (
  <TableHeader>
    <TableRow>
      <TableHead scope="col">Exercise</TableHead>
      <TableHead scope="col">Status</TableHead>
    </TableRow>
  </TableHeader>
);
import { Comparison, expectSameSize, Pair } from "./comparison.js";

const meta = {
  title: "Components/Skeletons/TableRow",
  component: TableRowSkeleton,
  parameters: { layout: "padded" },
} satisfies Meta<typeof TableRowSkeleton>;
export default meta;
type Story = StoryObj<typeof meta>;

export const LoadingAndLoaded: Story = {
  render: () => (
    <Comparison>
      <Pair
        name="text rows"
        sameWidth
        loading={
          <Table>
            {header}
            <TableBody>
              <TableRowSkeleton columns={2} />
              <TableRowSkeleton columns={2} />
            </TableBody>
          </Table>
        }
        loaded={
          <Table>
            {header}
            <TableBody>
              <TableRow>
                <TableCell>Bench press</TableCell>
                <TableCell>Planned</TableCell>
              </TableRow>
              <TableRow>
                <TableCell>Push-up</TableCell>
                <TableCell>Planned</TableCell>
              </TableRow>
            </TableBody>
          </Table>
        }
      />
      <Pair
        name="own cells"
        sameWidth
        loading={
          <Table>
            {header}
            <TableBody>
              <TableRowSkeleton>
                <TableCell>
                  <TextSkeleton />
                </TableCell>
                <TableCell>
                  <BadgeSkeleton />
                </TableCell>
              </TableRowSkeleton>
            </TableBody>
          </Table>
        }
        loaded={
          <Table>
            {header}
            <TableBody>
              <TableRow>
                <TableCell>Bench press</TableCell>
                <TableCell>
                  <Badge>Planned</Badge>
                </TableCell>
              </TableRow>
            </TableBody>
          </Table>
        }
      />
    </Comparison>
  ),
  play: async ({ canvasElement }) => expectSameSize(canvasElement),
};
