// Shows the final number as plain text. It used to count up from 0 when scrolled into view, and search
// crawlers that render the page indexed a mid-count value ("3+ years in export").
export default function CountUp({ value, suffix = '' }) {
  return <span>{value}{suffix}</span>;
}
