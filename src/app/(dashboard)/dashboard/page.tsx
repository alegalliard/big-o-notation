import Image from 'next/image';
import DashboardLayout from '../../components/DashboardLayout';
import Link from 'next/link';

export default function Dashboard() {
  return (
    <>
      <h1 className="text-3xl">Big O Notation</h1>
      <p>
        Essa é minha biblioteca pessoas de estudos e anotações sobre algoritmos e estruturas de
        dados, além de ser um playground para exercitar os conceitos do React, do NextJS, Tailwind e
        testes.
      </p>
      <p>Todos os exercícios:</p>
      <ul>
        <li>
          <Link href={'/dashboard/twoSum'}>Two Sum</Link>
        </li>
      </ul>
    </>
  );
}
