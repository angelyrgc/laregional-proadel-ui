export interface MenuItem {
    icon: string;
    title: string;
    link: string;
    options?: MenuOption;
  }
  
  export interface MenuOption {
    title: string;
    subOptions?: string[];
  }