import React from 'react';

const Header = () => {
  return (
    <header className="sticky top-0 z-50 flex items-center justify-between whitespace-nowrap border-b border-solid border-b-[#232f48] bg-[#111722]/95 backdrop-blur px-6 py-3 w-full">
      <div className="flex items-center gap-8">
        <div className="flex items-center gap-3 text-white">
          <div className="size-8 bg-gradient-to-br from-primary to-accent-cyan rounded-lg flex items-center justify-center text-white">
            <span className="material-symbols-outlined text-xl">dataset</span>
          </div>
          <h2 className="text-white text-lg font-bold leading-tight tracking-wide uppercase">Wallace Formation</h2>
        </div>
        <label className="hidden md:flex flex-col min-w-64 h-9">
          <div className="flex w-full flex-1 items-stretch rounded-lg h-full bg-[#1e2433] border border-[#2a3449] group-focus-within:border-primary transition-colors">
            <div className="text-[#92a4c9] flex items-center justify-center pl-3 pr-2">
              <span className="material-symbols-outlined text-[20px]">search</span>
            </div>
            <input
              className="flex w-full min-w-0 flex-1 bg-transparent text-white focus:outline-none placeholder:text-[#586580] text-sm"
              placeholder="Ask Wallace AI..."
              defaultValue=""
            />
          </div>
        </label>
      </div>
      <div className="flex items-center gap-6">
        <nav className="hidden lg:flex items-center gap-6">
          <a className="text-white text-sm font-medium hover:text-primary transition-colors" href="#">Dashboard</a>
          <a className="text-[#92a4c9] text-sm font-medium hover:text-white transition-colors" href="#">Studies</a>
          <a className="text-[#92a4c9] text-sm font-medium hover:text-white transition-colors" href="#">Equipment</a>
          <a className="text-[#92a4c9] text-sm font-medium hover:text-white transition-colors" href="#">Reports</a>
        </nav>
        <div className="flex gap-3">
          <button className="flex items-center justify-center size-9 rounded-full hover:bg-[#2a3449] text-[#92a4c9] hover:text-white transition-colors">
            <span className="material-symbols-outlined text-[20px]">settings</span>
          </button>
          <button className="relative flex items-center justify-center size-9 rounded-full hover:bg-[#2a3449] text-[#92a4c9] hover:text-white transition-colors">
            <span className="material-symbols-outlined text-[20px]">notifications</span>
            <span className="absolute top-2 right-2 size-2 bg-accent-danger rounded-full border border-[#111722]"></span>
          </button>
          <div
            className="size-9 rounded-full bg-cover bg-center border border-[#2a3449]"
            data-alt="User profile avatar showing a professional looking person"
            style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuD4H9SlAusOkjZmPR5osvqlRdExp9yorroMnDrDqYjv8lS6LYYrfM48GBLK1DEVPbdk8kCq-yQDHKZ17OLaLlbTbPwhYQna3Sra7ZMTo2UCeF7oXH1OFgiafAc66S5umDndyqzYnrb3Dte9R8hlaNyhu6J3ddE5VoNfXK1SThITuxHRuK8D620FCkIOJ-htm6SnHpG2YIWrc77bvqT48-Xdr1SfBLeMaSNOsQtXquRtXezYiXGM_VUJLcKrF24Y85KAXPJJ33i589A")' }}
          ></div>
        </div>
      </div>
    </header>
  );
};

export default Header;
