"use client";

import { motion, type HTMLMotionProps } from "framer-motion";

type RevealProps = HTMLMotionProps<"div"> & {
	delay?: number;
	y?: number;
};

/**
 * Fades and slides content up as it enters the viewport.
 * Respects reduced-motion via framer-motion's built-in handling.
 */
export function Reveal({
	children,
	delay = 0,
	y = 16,
	...props
}: RevealProps) {
	return (
		<motion.div
			initial={{ opacity: 0, y }}
			whileInView={{ opacity: 1, y: 0 }}
			viewport={{ once: true, margin: "-80px" }}
			transition={{
				duration: 0.6,
				delay,
				ease: [0.16, 1, 0.3, 1],
			}}
			{...props}
		>
			{children}
		</motion.div>
	);
}
