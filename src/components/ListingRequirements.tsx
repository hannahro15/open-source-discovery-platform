// Shared by the guidelines and the submit page, so both show the same rules.
export function ListingRequirements() {
  return (
    <>
      <h2>Must have</h2>
      <ul>
        <li>
          A small, lesser-known project (under 500 stars is a rough guide).
        </li>
        <li>A public GitHub repository.</li>
        <li>An open source licence.</li>
        <li>
          A contributing guide (for example a <code>CONTRIBUTING.md</code>{" "}
          file).
        </li>
        <li>Real code, not a placeholder or an empty demo.</li>
        <li>Not already listed on this site.</li>
        <li>No spam, malware or harmful content.</li>
      </ul>

      <h2>Good to have</h2>
      <ul>
        <li>A Code of Conduct.</li>
        <li>
          An open issue labelled <code>good first issue</code> or{" "}
          <code>help wanted</code>.
        </li>
        <li>
          Recent activity: a commit, or a reply to an issue, in the last 3
          months.
        </li>
      </ul>
    </>
  );
}
