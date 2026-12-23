import { PROFILE } from '../data/profile';

/**
 * Minimal editorial footer.
 */
export default function Footer() {
  return (
    <footer className="border-t border-[#F6C6DC]/12 px-5 py-10 sm:px-8 lg:px-12">
      <div className="mx-auto flex max-w-[1440px] items-center justify-center sm:justify-start">
        <span className="text-lg font-extrabold tracking-tight text-[#F7EFF3]">
          {PROFILE.name}
          <span className="text-[#E0188F]">.</span>
        </span>
      </div>
    </footer>
  );
}
