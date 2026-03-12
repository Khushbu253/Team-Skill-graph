"use client";

import { useEffect, useRef } from "react";
import cytoscape from "cytoscape";
import dagre from "cytoscape-dagre";

cytoscape.use(dagre);

export default function GraphCanvas({
    nodes,
    edges,
    onNodeClick,
    showEditIcon,
    hideEditIcon
}: any) {

    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {

        if (!containerRef.current) return;

        const cy = cytoscape({

            container: containerRef.current,

            elements: [

                ...nodes.map((n: any) => ({
                    data: {
                        id: n.id,
                        label: n.data.name,
                        name: n.data.name,
                        role: n.data.role,
                        category: n.data.category,
                        type: n.type
                    }
                })),

                ...edges.map((e: any) => ({
                    data: {
                        id: e.id,
                        source: e.source,
                        target: e.target,
                        label: e.label,
                        proficiency: e.label
                    }
                }))
            ],
            style: [
                {
                    selector: 'node[type="person"]',
                    style: {
                        "background-color": "#3b82f6",
                        "label": "data(name)",
                        "color": "#ffffff",

                        "text-valign": "center",
                        "text-halign": "center",

                        "font-size": "18px",
                        "font-weight": "500",

                        "shape": "round-rectangle",

                        "width": "label",
                        "height": "label",

                        "padding": "22px"
                    }
                },

                /* SKILL NODE */

                {
                    selector: 'node[type="skill"]',
                    style: {
                        "background-color": "#10b981",
                        "label": "data(name)",
                        "color": "#ffffff",

                        "text-valign": "center",
                        "text-halign": "center",

                        "font-size": "18px",

                        "shape": "round-rectangle",

                        "width": "label",
                        "height": "label",

                        "padding": "20px"
                    }
                },
                {
                    selector: "edge",
                    style: {
                        "width": 2,
                        "label": "data(label)",
                        "curve-style": "bezier",
                        "target-arrow-shape": "triangle"
                    } as any
                },
            ],

            layout: {
                name: "dagre",
                rankDir: "TB",
                rankSep: 250,
                nodeSep: 150,
                edgeSep: 100,
                animate: true
            } as any

        });

        cy.on("mouseover", "node", (evt) => {

            const node = evt.target;
            const pos = node.renderedPosition();

            showEditIcon({
                node,
                x: pos.x - 40,
                y: pos.y - 40
            });

        });

        cy.on("mouseout", "node", () => {

            hideEditIcon();

        });
        cy.on("tap", "node", (evt) => {

            const node = evt.target;

            onNodeClick(evt, node);

        });

        return () => cy.destroy();

    }, [nodes, edges]);

    return (

        <div
            ref={containerRef}
            className="w-full h-full"
            style={{
                position: "absolute",
                top: 0,
                left: 0,
                zIndex: 1
            }}
        />

    );

}