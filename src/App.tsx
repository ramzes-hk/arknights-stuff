import {
 Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import _character_table from "../public/character_table.json";
const character_table = _character_table as Record<string, Character>;

interface Power {
		nationId: string | null;
		groupId: string | null;
		teamId: string| null;
};

interface Character {
	name: string;
	mainPower: Power | null;
	subPower: Power | null;
	profession: string;
	subProfessionId: string;
};

function App() {
	return (
	<div>
<Table>
  <TableCaption>A list of your recent invoices.</TableCaption>
  <TableHeader>
    <TableRow>
      <TableHead className="w-[100px]">Name</TableHead>
      <TableHead>MainPower</TableHead>
      <TableHead>Profession</TableHead>
      <TableHead className="text-right">Sub Profession</TableHead>
    </TableRow>
  </TableHeader>
  <TableBody>
      {Object.entries(character_table).map(([key, char]) => ( 
    <TableRow key={key}>
      <TableCell className="font-medium">{char.name}</TableCell>
      <TableCell>{JSON.stringify(char.mainPower)}</TableCell>
      <TableCell>{char.profession}</TableCell>
      <TableCell className="text-right">{char.subProfessionId}</TableCell>
    </TableRow>
))}
  </TableBody>
</Table>
		</div>
	);
}

export default App;
