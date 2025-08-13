"use client";

import { FC, ReactNode } from "react";

interface ILayoutClientProps {
  children: ReactNode;
}

const LayoutClient: FC<ILayoutClientProps> = ({ children }) => {
  return <div>{children}</div>;
};

export default LayoutClient;
