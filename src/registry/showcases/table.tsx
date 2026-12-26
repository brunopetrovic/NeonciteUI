import {
  Table,
  TableCaption,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
  TableFooter,
} from "@/registry/ui/table";
export function Preview() {
  return (
    <Table>
      <TableCaption>Demo traffic</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead scope="col">Region</TableHead>
          <TableHead scope="col">Requests</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow>
          <TableCell>Paris</TableCell>
          <TableCell>832</TableCell>
        </TableRow>
        <TableRow>
          <TableCell>Tokyo</TableCell>
          <TableCell>472</TableCell>
        </TableRow>
      </TableBody>
      <TableFooter>
        <TableRow>
          <TableCell>Total</TableCell>
          <TableCell>1,304</TableCell>
        </TableRow>
      </TableFooter>
    </Table>
  );
}
export const usage = `import {
  Table,
  TableCaption,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
  TableFooter,
} from "@/components/neoncite/table";
export function Demo() {
  return (
    <Table>
      <TableCaption>Demo traffic</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead scope="col">Region</TableHead>
          <TableHead scope="col">Requests</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow>
          <TableCell>Paris</TableCell>
          <TableCell>832</TableCell>
        </TableRow>
        <TableRow>
          <TableCell>Tokyo</TableCell>
          <TableCell>472</TableCell>
        </TableRow>
      </TableBody>
      <TableFooter>
        <TableRow>
          <TableCell>Total</TableCell>
          <TableCell>1,304</TableCell>
        </TableRow>
      </TableFooter>
    </Table>
  );
}
`;
