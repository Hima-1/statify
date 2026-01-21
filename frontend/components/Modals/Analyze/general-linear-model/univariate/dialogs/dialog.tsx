import React, { useCallback, useEffect, useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import {
    ResizableHandle,
    ResizablePanel,
    ResizablePanelGroup,
} from "@/components/ui/resizable";
import type {
    TargetListConfig,
} from "@/components/Common/VariableListManager";
import VariableListManager from "@/components/Common/VariableListManager";
import type { Variable } from "@/types/Variable";
import type {
    UnivariateDialogProps,
    UnivariateMainType,
} from "@/components/Modals/Analyze/general-linear-model/univariate/types/univariate";
import { useModal } from "@/hooks/useModal";
import { useVariableStore } from "@/stores/useVariableStore";
import { toast } from "sonner";
import { HelpCircle } from "lucide-react";
import { AnimatePresence } from "framer-motion";
import {
    TooltipProvider,
    Tooltip,
    TooltipTrigger,
    TooltipContent,
} from "@/components/ui/tooltip";
import { TourPopup } from "@/components/Common/TourComponents";
import { useTourGuide } from "../hooks/useTourGuide";
import { univariateTourSteps } from "../hooks/tourConfig";

export const UnivariateDialog = ({
    isMainOpen,
    setIsMainOpen,
    setIsModelOpen,
    setIsContrastOpen,
    setIsPlotsOpen,
    setIsPostHocOpen,
    setIsEMMeansOpen,
    setIsSaveOpen,
    setIsOptionsOpen,
    setIsBootstrapOpen,
    updateFormData,
    data,
    globalVariables,
    onContinue,
    onReset,
}: UnivariateDialogProps) => {
    const [mainState, setMainState] = useState<UnivariateMainType>({ ...data });
    const { closeModal } = useModal();
    const { variables } = useVariableStore();

    const {
        tourActive,
        currentStep,
        tourSteps,
        currentTargetElement,
        startTour,
        nextStep,
        prevStep,
        endTour,
    } = useTourGuide(univariateTourSteps);

    const [availableVars, setAvailableVars] = useState<Variable[]>([]);
    const [depVar, setDepVar] = useState<Variable[]>([]);
    const [fixFactor, setFixFactor] = useState<Variable[]>([]);
    const [randFactor, setRandFactor] = useState<Variable[]>([]);
    const [covar, setCovar] = useState<Variable[]>([]);
    const [wlsWeight, setWlsWeight] = useState<Variable[]>([]);
    const [highlightedVariable, setHighlightedVariable] = useState<{
        id: string;
        source: string;
    } | null>(null);

    const isVariableDisabled = useCallback(
        (variable: Variable, targetListId?: string): boolean => {
            // All variables must be NUMERIC
            if (variable.type !== "NUMERIC") {
                return true;
            }

            // If no specific target, just check if NUMERIC (for general filtering)
            if (!targetListId) {
                return false;
            }

            // Dependent Variable, Covariates, and WLS Weight must be scale
            if (
                targetListId === "DepVar" ||
                targetListId === "Covar" ||
                targetListId === "WlsWeight"
            ) {
                return variable.measure !== "scale";
            }

            // Fixed Factors and Random Factors must be nominal or ordinal
            if (targetListId === "FixFactor" || targetListId === "RandFactor") {
                return (
                    variable.measure !== "nominal" &&
                    variable.measure !== "ordinal"
                );
            }

            return false;
        },
        []
    );

    const handleDoubleClick = useCallback(
        (variable: Variable, sourceListId: string) => {
            if (sourceListId === "available") {
                // Check if variable is numeric first
                if (variable.type !== "NUMERIC") {
                    toast.warning(
                        "Only numeric variables are allowed in this analysis."
                    );
                    return;
                }

                // Try to move to the most appropriate target based on variable measure
                if (variable.measure === "scale") {
                    if (
                        !isVariableDisabled(variable, "DepVar") &&
                        depVar.length === 0
                    ) {
                        handleMoveVariable(variable, "available", "DepVar");
                    } else if (!isVariableDisabled(variable, "Covar")) {
                        handleMoveVariable(variable, "available", "Covar");
                    } else {
                        toast.warning(
                            `Variable "${variable.name}" is already assigned or cannot be moved to an available scale variable list.`
                        );
                    }
                } else if (
                    variable.measure === "nominal" ||
                    variable.measure === "ordinal"
                ) {
                    if (!isVariableDisabled(variable, "FixFactor")) {
                        handleMoveVariable(variable, "available", "FixFactor");
                    } else {
                        toast.warning(
                            `Variable "${variable.name}" cannot be moved to Fixed Factors.`
                        );
                    }
                } else {
                    toast.warning(
                        `Variable "${variable.name}" has measure type "${variable.measure}" which is not suitable for any target list in this analysis.`
                    );
                }
            } else {
                // Move back to available
                handleMoveVariable(variable, sourceListId, "available");
            }
        },
        [depVar.length, isVariableDisabled]
    );

    const listStateSetters: Record<
        string,
        React.Dispatch<React.SetStateAction<Variable[]>>
    > = useMemo(
        () => ({
            available: setAvailableVars,
            DepVar: setDepVar,
            FixFactor: setFixFactor,
            RandFactor: setRandFactor,
            Covar: setCovar,
            WlsWeight: setWlsWeight,
        }),
        [
            setAvailableVars,
            setDepVar,
            setFixFactor,
            setRandFactor,
            setCovar,
            setWlsWeight,
        ]
    );

    useEffect(() => {
        setMainState({ ...data });

        // Use variables from useVariableStore instead of redefining them
        const filteredVariables = variables.filter((v) => v.name !== "");

        const initialUsedNames = new Set(
            [
                data.DepVar,
                ...(data.FixFactor || []),
                ...(data.RandFactor || []),
                ...(data.Covar || []),
                data.WlsWeight,
            ].filter(Boolean)
        );

        const varsMap = new Map(filteredVariables.map((v) => [v.name, v]));

        setDepVar(
            data.DepVar
                ? ([varsMap.get(data.DepVar)].filter(Boolean) as Variable[])
                : []
        );
        setFixFactor(
            (data.FixFactor || [])
                .map((name) => varsMap.get(name))
                .filter(Boolean) as Variable[]
        );
        setRandFactor(
            (data.RandFactor || [])
                .map((name) => varsMap.get(name))
                .filter(Boolean) as Variable[]
        );
        setCovar(
            (data.Covar || [])
                .map((name) => varsMap.get(name))
                .filter(Boolean) as Variable[]
        );
        setWlsWeight(
            data.WlsWeight
                ? ([varsMap.get(data.WlsWeight)].filter(Boolean) as Variable[])
                : []
        );
        setAvailableVars(
            filteredVariables.filter((v) => !initialUsedNames.has(v.name))
        );
    }, [data, variables]);

    useEffect(() => {
        setMainState((prevState) => ({
            ...prevState,
            DepVar: depVar[0]?.name || null,
            FixFactor: fixFactor.map((v) => v.name),
            RandFactor: randFactor.map((v) => v.name),
            Covar: covar.map((v) => v.name),
            WlsWeight: wlsWeight[0]?.name || null,
        }));
    }, [depVar, fixFactor, randFactor, covar, wlsWeight]);

    const targetListsConfig: TargetListConfig[] = useMemo(
        () => [
            {
                id: "DepVar",
                title: "Dependent Variable:",
                variables: depVar,
                height: "auto",
                maxItems: 1,
                containerId: "univariate-dependent-variable",
            },
            {
                id: "FixFactor",
                title: "Fixed Factor(s):",
                variables: fixFactor,
                height: "100px",
                containerId: "univariate-fixed-factors",
            },
            {
                id: "RandFactor",
                title: "Random Factor(s):",
                variables: randFactor,
                height: "100px",
                containerId: "univariate-random-factors",
            },
            {
                id: "Covar",
                title: "Covariate(s):",
                variables: covar,
                height: "100px",
                containerId: "univariate-covariates",
            },
            {
                id: "WlsWeight",
                title: "WLS Weight:",
                variables: wlsWeight,
                height: "auto",
                maxItems: 1,
                containerId: "univariate-wls-weight",
                droppable: false,
                draggableItems: false,
                disabled: true,
            },
        ],
        [depVar, fixFactor, randFactor, covar, wlsWeight]
    );

    const handleMoveVariable = useCallback(
        (variable: Variable, fromListId: string, toListId: string) => {
            // Prevent moving variables that don't meet the criteria for the target list
            if (
                toListId !== "available" &&
                isVariableDisabled(variable, toListId)
            ) {
                // Show appropriate warning messages based on the target and variable properties
                if (variable.type !== "NUMERIC") {
                    toast.warning(
                        "Only numeric variables are allowed in this analysis."
                    );
                    return;
                }

                if (
                    toListId === "DepVar" ||
                    toListId === "Covar" ||
                    toListId === "WlsWeight"
                ) {
                    if (variable.measure !== "scale") {
                        const targetName =
                            toListId === "DepVar"
                                ? "Dependent Variable"
                                : toListId === "Covar"
                                ? "Covariates"
                                : "WLS Weight";
                        toast.warning(
                            `${targetName} must be scale variables. Variable "${variable.name}" has measure type "${variable.measure}".`
                        );
                        return;
                    }
                }

                if (toListId === "FixFactor" || toListId === "RandFactor") {
                    if (
                        variable.measure !== "nominal" &&
                        variable.measure !== "ordinal"
                    ) {
                        const targetName =
                            toListId === "FixFactor"
                                ? "Fixed Factors"
                                : "Random Factors";
                        toast.warning(
                            `${targetName} must be nominal or ordinal variables. Variable "${variable.name}" has measure type "${variable.measure}".`
                        );
                        return;
                    }
                }

                return;
            }

            const fromSetter = listStateSetters[fromListId];
            const toSetter = listStateSetters[toListId];
            const toListConfig = targetListsConfig.find(
                (l) => l.id === toListId
            );

            if (fromSetter) {
                fromSetter((prev) =>
                    prev.filter((v) => v.tempId !== variable.tempId)
                );
            }

            if (toSetter) {
                if (toListConfig?.maxItems === 1) {
                    toSetter((prev) => {
                        if (prev.length > 0) {
                            const existingVar = prev[0];
                            setAvailableVars((avail) => [
                                ...avail,
                                existingVar,
                            ]);
                        }
                        return [variable];
                    });
                } else {
                    toSetter((prev) => [...prev, variable]);
                }
            }
        },
        [
            listStateSetters,
            targetListsConfig,
            setAvailableVars,
            isVariableDisabled,
        ]
    );

    const handleReorderVariable = useCallback(
        (listId: string, newVariables: Variable[]) => {
            const setter = listStateSetters[listId];
            if (setter) {
                setter(newVariables);
            }
        },
        [listStateSetters]
    );

    const handleContinue = () => {
        if (depVar.length === 0) {
            toast.warning("Please select a dependent variable.");
            return;
        }

        if (
            fixFactor.length === 0 &&
            randFactor.length === 0 &&
            covar.length === 0
        ) {
            toast.warning(
                "Please select at least one fixed factor, random factor, or covariate."
            );
            return;
        }

        Object.entries(mainState).forEach(([key, value]) => {
            updateFormData(key as keyof UnivariateMainType, value);
        });

        setIsMainOpen(false);
        onContinue(mainState);
    };

    const openDialog =
        (setter: React.Dispatch<React.SetStateAction<boolean>>) => () => {
            Object.entries(mainState).forEach(([key, value]) => {
                updateFormData(key as keyof UnivariateMainType, value);
            });
            setter(true);
        };

    const handleDialog = () => {
        setIsMainOpen(false);
        closeModal();
    };

    if (!isMainOpen) return null;

    return (
        <div className="flex flex-col h-full">
            <AnimatePresence>
                {tourActive &&
                    tourSteps.length > 0 &&
                    currentStep < tourSteps.length && (
                        <TourPopup
                            step={tourSteps[currentStep]}
                            currentStep={currentStep}
                            totalSteps={tourSteps.length}
                            onNext={nextStep}
                            onPrev={prevStep}
                            onClose={endTour}
                            targetElement={currentTargetElement}
                        />
                    )}
            </AnimatePresence>
            <div className="p-4 flex-grow">
                <ResizablePanelGroup
                    direction="horizontal"
                    className="min-h-[400px] rounded-lg border md:min-w-[200px]"
                >
                    <ResizablePanel defaultSize={75}>
                        <div
                            id="univariate-available-variables"
                            className="p-2 h-full"
                        >
                            <VariableListManager
                                availableVariables={availableVars}
                                targetLists={targetListsConfig}
                                variableIdKey="tempId"
                                highlightedVariable={highlightedVariable}
                                setHighlightedVariable={setHighlightedVariable}
                                onMoveVariable={handleMoveVariable}
                                onReorderVariable={handleReorderVariable}
                                onVariableDoubleClick={handleDoubleClick}
                                isVariableDisabled={isVariableDisabled}
                                showArrowButtons={true}
                                availableListHeight="450px"
                            />
                        </div>
                    </ResizablePanel>
                    <ResizableHandle withHandle />
                    <ResizablePanel defaultSize={25}>
                        <div className="flex flex-col w-full h-full items-center justify-between p-2">
                            <div className="flex flex-col gap-2 w-full">
                                <Button
                                    className="w-full"
                                    variant="outline"
                                    onClick={openDialog(setIsModelOpen)}
                                >
                                    Model
                                </Button>
                                <Button
                                    className="w-full"
                                    variant="outline"
                                    onClick={openDialog(setIsContrastOpen)}
                                >
                                    Contrasts
                                </Button>
                                <Button
                                    className="w-full"
                                    variant="outline"
                                    disabled={true}
                                    onClick={openDialog(setIsPlotsOpen)}
                                >
                                    Plots
                                </Button>
                                <Button
                                    className="w-full"
                                    variant="outline"
                                    disabled={true}
                                    onClick={openDialog(setIsPostHocOpen)}
                                >
                                    Post Hoc
                                </Button>
                                <Button
                                    className="w-full"
                                    variant="outline"
                                    onClick={openDialog(setIsEMMeansOpen)}
                                >
                                    EM Means
                                </Button>
                                <Button
                                    className="w-full"
                                    variant="outline"
                                    onClick={openDialog(setIsSaveOpen)}
                                >
                                    Save
                                </Button>
                                <Button
                                    className="w-full"
                                    variant="outline"
                                    onClick={openDialog(setIsOptionsOpen)}
                                >
                                    Options
                                </Button>
                                <Button
                                    className="w-full"
                                    variant="outline"
                                    disabled={true}
                                    onClick={openDialog(setIsBootstrapOpen)}
                                >
                                    Bootstrap
                                </Button>
                            </div>
                        </div>
                    </ResizablePanel>
                </ResizablePanelGroup>
            </div>
            <div className="px-6 py-3 border-t border-border flex items-center justify-between bg-secondary flex-shrink-0">
                <div>
                    <TooltipProvider>
                        <Tooltip>
                            <TooltipTrigger asChild>
                                <Button
                                    variant="ghost"
                                    size="icon"
                                    onClick={startTour}
                                    className="h-8 w-8 rounded-full hover:bg-primary/10 hover:text-primary"
                                >
                                    <HelpCircle className="h-4 w-4" />
                                </Button>
                            </TooltipTrigger>
                            <TooltipContent side="top">
                                <p className="text-xs">Start feature tour</p>
                            </TooltipContent>
                        </Tooltip>
                    </TooltipProvider>
                </div>
                <div>
                    <Button
                        type="button"
                        variant="outline"
                        onClick={onReset}
                        className="mr-2"
                    >
                        Reset
                    </Button>
                    <Button
                        type="button"
                        variant="outline"
                        onClick={handleDialog}
                        className="mr-2"
                    >
                        Cancel
                    </Button>
                    <Button
                        id="univariate-ok-button"
                        type="button"
                        onClick={handleContinue}
                    >
                        OK
                    </Button>
                </div>
            </div>
        </div>
    );
};
