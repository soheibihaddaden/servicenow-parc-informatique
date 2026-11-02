import '@servicenow/sdk/global'

declare global {
    namespace Now {
        namespace Internal {
            interface Keys extends KeysRegistry {
                explicit: {
                    acl_attribution_create: {
                        table: 'sys_security_acl'
                        id: 'd54b4a860fc3493ebe5508991630b567'
                    }
                    acl_attribution_delete: {
                        table: 'sys_security_acl'
                        id: '3619d242d33c4ddfb7bb309bede24578'
                    }
                    acl_attribution_read: {
                        table: 'sys_security_acl'
                        id: 'd207731f48aa4fec9bec7dc2cdb7367a'
                    }
                    acl_attribution_write: {
                        table: 'sys_security_acl'
                        id: '66cd28706e54492a9e35842280dcdd9f'
                    }
                    acl_licence_create: {
                        table: 'sys_security_acl'
                        id: '9a8572918f7b4f3fa670a2d7d18926a8'
                    }
                    acl_licence_delete: {
                        table: 'sys_security_acl'
                        id: '752f1785976b49a8a33fbdcd93e90e59'
                    }
                    acl_licence_read: {
                        table: 'sys_security_acl'
                        id: 'dd376d6533fd45cf8dc6c4d5ace2f00e'
                    }
                    acl_licence_write: {
                        table: 'sys_security_acl'
                        id: '77536199a00c4583ad07b5fa1c00dafb'
                    }
                    acl_materiel_create: {
                        table: 'sys_security_acl'
                        id: '566979c0437249c28df7a8e6bbf557ac'
                    }
                    acl_materiel_delete: {
                        table: 'sys_security_acl'
                        id: 'a8172f1d855e4e02bfd5316fd17df96c'
                    }
                    acl_materiel_read: {
                        table: 'sys_security_acl'
                        id: 'c0cb59eaa3204a198ffee96b1c5b2ea0'
                    }
                    acl_materiel_write: {
                        table: 'sys_security_acl'
                        id: 'b28930d23b7a4236b7cbbb9d8870bb22'
                    }
                    bom_json: {
                        table: 'sys_module'
                        id: 'b7e77392277349b3877d8fe214299a96'
                    }
                    br_attribution_compteur: {
                        table: 'sys_script'
                        id: '78b52fab60e74e8b85d03e3b6972afd1'
                    }
                    br_attribution_controle: {
                        table: 'sys_script'
                        id: 'a3dba5fdc9c547b8bf45310e3e5e4969'
                    }
                    br_licence_postes: {
                        table: 'sys_script'
                        id: '7b9cca42646246ec9da524119ffea172'
                    }
                    br_materiel_disponibilite: {
                        table: 'sys_script'
                        id: '71dc12aaf4d84bc8846b4ee9dab78f58'
                    }
                    br_materiel_synchro: {
                        table: 'sys_script'
                        id: '1a6d6fc41d8241f6bc82a50896a80826'
                    }
                    cat_demande_materiel: {
                        table: 'sc_cat_item'
                        id: '1d9d821568684afca2d49abddb0c2782'
                    }
                    cs_materiel_attribue_a: {
                        table: 'sys_script_client'
                        id: '7e00333d67a243838e03567d43ce44e8'
                    }
                    dashboard_parc: {
                        table: 'par_dashboard'
                        id: 'd213f32cf0a1412595b3c36ebabc6861'
                    }
                    dashboard_parc_tab: {
                        table: 'par_dashboard_tab'
                        id: 'c4cd4693a6a44e3f98e2eecf70fcedfc'
                    }
                    demo_licence_1: {
                        table: 'x_parc_info_licence'
                        id: '88c8eb0ba3ff4aa2945618f2c7ccb0e7'
                    }
                    demo_licence_2: {
                        table: 'x_parc_info_licence'
                        id: 'fb34c1cdccf5477d895e98824afb75bf'
                    }
                    demo_licence_3: {
                        table: 'x_parc_info_licence'
                        id: 'ff682b5ad4014691bc620c4fac05d892'
                    }
                    demo_materiel_1: {
                        table: 'x_parc_info_materiel'
                        id: 'b6da6c9e0826486d84431e58281018e0'
                    }
                    demo_materiel_2: {
                        table: 'x_parc_info_materiel'
                        id: '156899ba844446db9ea1be4bd5f56919'
                    }
                    demo_materiel_3: {
                        table: 'x_parc_info_materiel'
                        id: 'd8a714f5f52f41a381f90565a2dbb03b'
                    }
                    demo_materiel_4: {
                        table: 'x_parc_info_materiel'
                        id: 'ed0a11e6e3c4430cacefc7c106e94390'
                    }
                    demo_materiel_5: {
                        table: 'x_parc_info_materiel'
                        id: 'ba8c95c947c04fb2be0bcda4c45619cf'
                    }
                    flow_approbation_manager: {
                        table: 'sys_hub_action_instance_v2'
                        id: '93c4b6493ee14d43846f6294762ee74e'
                    }
                    flow_cloture_ok: {
                        table: 'sys_hub_action_instance_v2'
                        id: '37a29348840f4288989a4d1a243c2e22'
                    }
                    flow_cloture_refus: {
                        table: 'sys_hub_action_instance_v2'
                        id: 'ab916543e64d448da0d6fee7bdcd0dad'
                    }
                    flow_demande_materiel: {
                        table: 'sys_hub_flow'
                        id: '7385ea3c783a4180a76903ab6bafc740'
                    }
                    flow_demande_materiel_trigger: {
                        table: 'sys_hub_trigger_instance_v2'
                        id: 'ddb63cd8829945f1b464a981d8f564ac'
                    }
                    flow_si_approuve: {
                        table: 'sys_hub_flow_logic_instance_v2'
                        id: 'f767c1eab5d3410fb2ea30f6d8410be9'
                    }
                    flow_sinon_refuse: {
                        table: 'sys_hub_flow_logic_instance_v2'
                        id: '33566c0f295e4b4a90166c6ee4966c94'
                    }
                    flow_tache_preparation: {
                        table: 'sys_hub_action_instance_v2'
                        id: '1e977a9e335a49b29568c6cab0dba9b6'
                    }
                    flow_variables: {
                        table: 'sys_hub_action_instance_v2'
                        id: 'e74df85b56414bf084260de61b21406e'
                    }
                    menu_parc: {
                        table: 'sys_app_application'
                        id: 'dd1d6b73e4424ca59ca7c870a2017e93'
                    }
                    module_attributions: {
                        table: 'sys_app_module'
                        id: 'c4a089a30f5846a6af124eb5f236bd18'
                    }
                    module_licences_all: {
                        table: 'sys_app_module'
                        id: '4aa00d17a541497488d84856433fb946'
                    }
                    module_materiel_all: {
                        table: 'sys_app_module'
                        id: 'c9af94566cc1425c98da7cb8ee534d2e'
                    }
                    module_materiel_new: {
                        table: 'sys_app_module'
                        id: '0356b05b5c0242b1889290bc03a20c98'
                    }
                    module_materiel_reparation: {
                        table: 'sys_app_module'
                        id: '38b2b7429a1541edbaac5a04ffcf431f'
                    }
                    module_materiel_stock: {
                        table: 'sys_app_module'
                        id: '5450df8ad84c4c8cab6106f35c7b0416'
                    }
                    module_sep_licences: {
                        table: 'sys_app_module'
                        id: '5e390840fd1046ff8c41437c8c02a9d4'
                    }
                    module_sep_materiel: {
                        table: 'sys_app_module'
                        id: 'f6404a615ce145a881299b772195ea3f'
                    }
                    package_json: {
                        table: 'sys_module'
                        id: '7bc796cb3650454a99e58e43b2cea567'
                    }
                    'src_server_licence-rules_ts': {
                        table: 'sys_module'
                        id: '18057b1cfaf740358d4d03d159521c45'
                    }
                    'src_server_materiel-rules_ts': {
                        table: 'sys_module'
                        id: 'd69aa737cbee4eb59b91aa24b4fb5ecb'
                    }
                    widget_attribue: {
                        table: 'par_dashboard_widget'
                        id: '083f53f3b7434f738ae97a5653d8c223'
                    }
                    widget_en_stock: {
                        table: 'par_dashboard_widget'
                        id: '9e35c909c1584a60853767060e9e4f11'
                    }
                    widget_par_statut: {
                        table: 'par_dashboard_widget'
                        id: 'e2ddfcabdf0f40e0a2087824af8302d1'
                    }
                    widget_par_type: {
                        table: 'par_dashboard_widget'
                        id: 'e658844ec7d142c5a672cd76ed153592'
                    }
                    widget_reparation: {
                        table: 'par_dashboard_widget'
                        id: 'fde1a49643e14f3e8c596b50697aef4c'
                    }
                }
                composite: [
                    {
                        table: 'sys_documentation'
                        id: '02fa5bf70531402fbc1be76a500a4b72'
                        key: {
                            name: 'x_parc_info_materiel'
                            element: 'warranty_end'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '055f821269584e54ab99411899c80830'
                        key: {
                            sys_ui_section: {
                                id: 'f3d7724844ed4ffdb41f205c3d95bc03'
                                key: {
                                    name: 'x_parc_info_licence'
                                    caption: 'Licence'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.split'
                            position: '4'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '0757e444e9a94c9e9a4e8c2c61c356de'
                        key: {
                            sys_security_acl: 'd54b4a860fc3493ebe5508991630b567'
                            sys_user_role: {
                                id: '5c8c653afd1f4557b46077e5da9d472b'
                                key: {
                                    name: 'x_parc_info.manager'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '0875eb9d8f214e36b84331011d59afe8'
                        key: {
                            name: 'x_parc_info_materiel'
                            element: 'status'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '08b08d72ca3640ffb67b06a864029845'
                        key: {
                            sys_security_acl: 'c0cb59eaa3204a198ffee96b1c5b2ea0'
                            sys_user_role: {
                                id: 'cdbe27643a744328befe525d40dfb6f2'
                                key: {
                                    name: 'x_parc_info.user'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '0bff79d1d1534079afa3239cb4079e87'
                        key: {
                            name: 'x_parc_info_licence'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '0e53488f93894cd0abf36d1d870322ee'
                        key: {
                            list_id: {
                                id: 'b6226105c459498ca4d46e73ddf51ac7'
                                key: {
                                    name: 'x_parc_info_materiel'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'type'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '10c71143f09845a8a9319c599abad84f'
                        key: {
                            list_id: {
                                id: '191f31bf545d4f33a1a5bf5cd22c8ece'
                                key: {
                                    name: 'x_parc_info_licence'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'used_seats'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: '10dd8248dae84760ae5c6a0e56a18690'
                        key: {
                            name: 'x_parc_info_materiel'
                            caption: 'Matériel'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '13013fd4d28b46fdb60da433e9332191'
                        key: {
                            name: 'x_parc_info_attribution'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '136345a1642a48f9949f145f8d1e7c49'
                        key: {
                            sys_security_acl: '566979c0437249c28df7a8e6bbf557ac'
                            sys_user_role: {
                                id: '5c8c653afd1f4557b46077e5da9d472b'
                                key: {
                                    name: 'x_parc_info.manager'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '143034bd3eb24e48be89520739caa202'
                        key: {
                            sys_ui_section: {
                                id: '10dd8248dae84760ae5c6a0e56a18690'
                                key: {
                                    name: 'x_parc_info_materiel'
                                    caption: 'Matériel'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'notes'
                            position: '10'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '15dd97fff2c84f5bbba6fed496d35f83'
                        key: {
                            sys_ui_section: {
                                id: 'f3d7724844ed4ffdb41f205c3d95bc03'
                                key: {
                                    name: 'x_parc_info_licence'
                                    caption: 'Licence'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'total_seats'
                            position: '5'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '1772a9f13a8e4894a3262aa8c87039e2'
                        key: {
                            name: 'x_parc_info_materiel'
                            element: 'assigned_on'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_list'
                        id: '191f31bf545d4f33a1a5bf5cd22c8ece'
                        key: {
                            name: 'x_parc_info_licence'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                            element: 'NULL'
                            relationship: 'NULL'
                            parent: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '1ce3e8062482451faa0065a2d3b996c3'
                        key: {
                            name: 'x_parc_info_materiel'
                            element: 'number'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '1efb88f0e343436eb45d0e782ccce63a'
                        key: {
                            name: 'x_parc_info_licence'
                            element: 'expiration_date'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: '1fc93ee030714786a41165aaff0e7e0f'
                        key: {
                            sys_ui_form: {
                                id: '8d4963a231604777b0cff487403b4a9b'
                                key: {
                                    name: 'x_parc_info_materiel'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: '10dd8248dae84760ae5c6a0e56a18690'
                                key: {
                                    name: 'x_parc_info_materiel'
                                    caption: 'Matériel'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '20d79c101fee4d9982ea1f8c01c5a661'
                        key: {
                            sys_ui_section: {
                                id: '10dd8248dae84760ae5c6a0e56a18690'
                                key: {
                                    name: 'x_parc_info_materiel'
                                    caption: 'Matériel'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'number'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '21da463e8f694aa581ce5393bd3dd3fd'
                        key: {
                            name: 'x_parc_info_licence'
                            element: 'name'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '22ee09127ace41a88e8513a76b3f8ee1'
                        key: {
                            sys_ui_section: {
                                id: '10dd8248dae84760ae5c6a0e56a18690'
                                key: {
                                    name: 'x_parc_info_materiel'
                                    caption: 'Matériel'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.begin_split'
                            position: '0'
                        }
                    },
                    {
                        table: 'par_dashboard_canvas'
                        id: '2396dd9961cf4df4882e2bc5afda8962'
                        key: {
                            dashboard: 'd213f32cf0a1412595b3c36ebabc6861'
                            dashboard_tab: 'c4cd4693a6a44e3f98e2eecf70fcedfc'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '25bceef432b44c28b29028b7102842e8'
                        key: {
                            list_id: {
                                id: '191f31bf545d4f33a1a5bf5cd22c8ece'
                                key: {
                                    name: 'x_parc_info_licence'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'total_seats'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '291dce1f0a174eac928e7f5755b9dff5'
                        key: {
                            sys_ui_section: {
                                id: 'bb08c818664846d398c1689e30ff19df'
                                key: {
                                    name: 'x_parc_info_attribution'
                                    caption: 'Attribution de licence'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'assigned_on'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '29b33e39170f448d9b854aea55c85d21'
                        key: {
                            sys_ui_section: {
                                id: 'bb08c818664846d398c1689e30ff19df'
                                key: {
                                    name: 'x_parc_info_attribution'
                                    caption: 'Attribution de licence'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'licence'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '2a1aa14ba4264b209840c731c92b2fa2'
                        key: {
                            list_id: {
                                id: 'b9c44f2b6ffc467f8a3afd3d24b363e7'
                                key: {
                                    name: 'x_parc_info_attribution'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'licence'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '2acd058b0d4e4badbc0019510bb59e8f'
                        key: {
                            name: 'x_parc_info_materiel'
                            element: 'purchase_date'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_form'
                        id: '2b050ef9eacf4b29a2cb8433ea6c04a0'
                        key: {
                            name: 'x_parc_info_licence'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '2b81eef3f87d419abdb4d64212a50b28'
                        key: {
                            sys_security_acl: 'd207731f48aa4fec9bec7dc2cdb7367a'
                            sys_user_role: {
                                id: 'cdbe27643a744328befe525d40dfb6f2'
                                key: {
                                    name: 'x_parc_info.user'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '2bab1837cad04ca1a1d0ca77a55dbead'
                        key: {
                            name: 'x_parc_info_materiel'
                            element: 'assigned_to'
                            language: 'en'
                        }
                    },
                    {
                        table: 'par_dashboard_permission'
                        id: '31d19031d7d6473abb39a232910deef7'
                        key: {
                            dashboard: 'd213f32cf0a1412595b3c36ebabc6861'
                            user: 'NULL'
                            group: 'NULL'
                            role: {
                                id: '5c8c653afd1f4557b46077e5da9d472b'
                                key: {
                                    name: 'x_parc_info.manager'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '32eecd7600e64638a3a14114ea8f126f'
                        key: {
                            sys_security_acl: '77536199a00c4583ad07b5fa1c00dafb'
                            sys_user_role: {
                                id: '5c8c653afd1f4557b46077e5da9d472b'
                                key: {
                                    name: 'x_parc_info.manager'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: '3c554c6c90294667a03419c1449ea189'
                        key: {
                            sys_ui_form: {
                                id: '2b050ef9eacf4b29a2cb8433ea6c04a0'
                                key: {
                                    name: 'x_parc_info_licence'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: 'bfc74d0e1a094f44a9311f0f6a038bfe'
                                key: {
                                    name: 'x_parc_info_licence'
                                    caption: 'Utilisateurs de la licence'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '3ec2b7ac898640c2a864dd61f92ace71'
                        key: {
                            name: 'x_parc_info_materiel'
                            element: 'status'
                            value: 'in_stock'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'question_choice'
                        id: '4084430051244dc19dd998a6a1bcd37b'
                        key: {
                            question: {
                                id: '6a7d1f50a149491ab28612887016ec72'
                                key: {
                                    cat_item: '1d9d821568684afca2d49abddb0c2782'
                                    variable_set: 'NULL'
                                    name: 'type_materiel'
                                }
                            }
                            value: 'desktop'
                        }
                    },
                    {
                        table: 'question_choice'
                        id: '41827ecdb86940c6b2caaf6d657e4850'
                        key: {
                            question: {
                                id: '6a7d1f50a149491ab28612887016ec72'
                                key: {
                                    cat_item: '1d9d821568684afca2d49abddb0c2782'
                                    variable_set: 'NULL'
                                    name: 'type_materiel'
                                }
                            }
                            value: 'monitor'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '419fef8f8f9c40c98a71f96c6f7b20dc'
                        key: {
                            name: 'x_parc_info_licence'
                            element: 'total_seats'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: '41ce6fd937db4605a4f783ad9bb08db7'
                        key: {
                            name: 'x_parc_info_materiel'
                            caption: 'Achat et garantie'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '42304ff15b9447b28147e55cf9ab9131'
                        key: {
                            list_id: {
                                id: '191f31bf545d4f33a1a5bf5cd22c8ece'
                                key: {
                                    name: 'x_parc_info_licence'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'expiration_date'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '42e816db05764bd4bbf0688759f8e7d1'
                        key: {
                            sys_ui_section: {
                                id: '41ce6fd937db4605a4f783ad9bb08db7'
                                key: {
                                    name: 'x_parc_info_materiel'
                                    caption: 'Achat et garantie'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'purchase_date'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '44777891da564d389c05ef3a351c87f5'
                        key: {
                            name: 'x_parc_info_licence'
                            element: 'used_seats'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '482da04c586c48098ad2d9965506c78a'
                        key: {
                            sys_ui_section: {
                                id: '10dd8248dae84760ae5c6a0e56a18690'
                                key: {
                                    name: 'x_parc_info_materiel'
                                    caption: 'Matériel'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'type'
                            position: '3'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '486b40c503d0488da0d429ce1cf6a756'
                        key: {
                            name: 'x_parc_info_materiel'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '4884756ae86b434287d976769cc321b5'
                        key: {
                            name: 'x_parc_info_materiel'
                            element: 'assigned_to'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '495db9d49ec5443b963b3be2dbe29dd7'
                        key: {
                            sys_security_acl: 'b28930d23b7a4236b7cbbb9d8870bb22'
                            sys_user_role: {
                                id: '5c8c653afd1f4557b46077e5da9d472b'
                                key: {
                                    name: 'x_parc_info.manager'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '4b66277f1a0c400db1fbb2bea7b8864b'
                        key: {
                            name: 'x_parc_info_licence'
                            element: 'vendor'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '4b6edbf7168a4ff5acde0dfa3f4529dd'
                        key: {
                            name: 'x_parc_info_materiel'
                            element: 'status'
                            value: 'retired'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: '4c33a40ecd014c16aad5c102b8155a67'
                        key: {
                            sys_ui_form: {
                                id: '2b050ef9eacf4b29a2cb8433ea6c04a0'
                                key: {
                                    name: 'x_parc_info_licence'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: 'f3d7724844ed4ffdb41f205c3d95bc03'
                                key: {
                                    name: 'x_parc_info_licence'
                                    caption: 'Licence'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_user_role_contains'
                        id: '4ded05738e17453bad7e567b244b3768'
                        key: {
                            role: {
                                id: '5c8c653afd1f4557b46077e5da9d472b'
                                key: {
                                    name: 'x_parc_info.manager'
                                }
                            }
                            contains: {
                                id: 'cdbe27643a744328befe525d40dfb6f2'
                                key: {
                                    name: 'x_parc_info.user'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '4f12509e102d441fb99b13d0150d4fba'
                        key: {
                            name: 'x_parc_info_licence'
                            element: 'vendor'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sc_cat_item_category'
                        id: '50116325860b4f4689604c19d46ae418'
                        key: {
                            sc_cat_item: '1d9d821568684afca2d49abddb0c2782'
                            sc_category: 'd258b953c611227a0146101fb1be7c31'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '558c9b0f6eee4066868c391daef32708'
                        key: {
                            name: 'x_parc_info_materiel'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '57a079f447614b779d3e6a26bd20cf96'
                        key: {
                            sys_ui_section: {
                                id: 'f3d7724844ed4ffdb41f205c3d95bc03'
                                key: {
                                    name: 'x_parc_info_licence'
                                    caption: 'Licence'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'vendor'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '588ca33845f044498bd386a138fe30b4'
                        key: {
                            name: 'x_parc_info_materiel'
                            element: 'status'
                            value: 'assigned'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'item_option_new'
                        id: '59a3173c20d84450a27307e9a5335379'
                        key: {
                            cat_item: '1d9d821568684afca2d49abddb0c2782'
                            variable_set: 'NULL'
                            name: 'date_souhaitee'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '5c3c659e863a4015a18ac49bec3811fc'
                        key: {
                            name: 'x_parc_info_materiel'
                            element: 'assigned_on'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: '5c8c653afd1f4557b46077e5da9d472b'
                        key: {
                            name: 'x_parc_info.manager'
                        }
                    },
                    {
                        table: 'par_dashboard_permission'
                        id: '620d4dc484db4fe089b6196684495eaf'
                        key: {
                            dashboard: 'd213f32cf0a1412595b3c36ebabc6861'
                            user: 'NULL'
                            group: 'NULL'
                            role: {
                                id: 'cdbe27643a744328befe525d40dfb6f2'
                                key: {
                                    name: 'x_parc_info.user'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_form'
                        id: '62a099fa2b244aeb8cd96bcbe0dc9707'
                        key: {
                            name: 'x_parc_info_attribution'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_ui_policy_action'
                        id: '653aa4ed922f403db9191f9943d079bc'
                        key: {
                            ui_policy: {
                                id: 'f2b8a3f8b9b940e4ad48a7e5711ac129'
                                key: {
                                    table: 'x_parc_info_materiel'
                                    short_description: 'Parc - Matériel retiré en lecture seule'
                                }
                            }
                            field: 'type'
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: '65ecf15795fa4db1bf3c617434578d6a'
                        key: {
                            sys_ui_form: {
                                id: '8d4963a231604777b0cff487403b4a9b'
                                key: {
                                    name: 'x_parc_info_materiel'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: '41ce6fd937db4605a4f783ad9bb08db7'
                                key: {
                                    name: 'x_parc_info_materiel'
                                    caption: 'Achat et garantie'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '6793188e4f4643ef94a1660694a53c0b'
                        key: {
                            name: 'x_parc_info_attribution'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '686cc53e43b7415ebdd8eccb073840ce'
                        key: {
                            name: 'x_parc_info_materiel'
                            element: 'notes'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '69ab475b7e3e43a89c4610ee995924dc'
                        key: {
                            name: 'x_parc_info_materiel'
                            element: 'status'
                        }
                    },
                    {
                        table: 'item_option_new'
                        id: '6a7d1f50a149491ab28612887016ec72'
                        key: {
                            cat_item: '1d9d821568684afca2d49abddb0c2782'
                            variable_set: 'NULL'
                            name: 'type_materiel'
                        }
                    },
                    {
                        table: 'sys_number'
                        id: '6aa8aea66df94356ac195e379c4109d5'
                        key: {
                            category: 'x_parc_info_materiel'
                            prefix: 'MAT'
                        }
                    },
                    {
                        table: 'sys_ui_policy_action'
                        id: '6c79b2ad140c4b64901df656dd1789ca'
                        key: {
                            ui_policy: {
                                id: 'de726218ec0b46789c71e8c7805643ff'
                                key: {
                                    table: 'x_parc_info_materiel'
                                    short_description: 'Parc - Utilisateur obligatoire si le matériel est attribué'
                                }
                            }
                            field: 'assigned_to'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '6cecdda46ef04db4844ee3c780c1b672'
                        key: {
                            sys_ui_section: {
                                id: '10dd8248dae84760ae5c6a0e56a18690'
                                key: {
                                    name: 'x_parc_info_materiel'
                                    caption: 'Matériel'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'name'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '6d2c8820aa104d81bbd2fe2e803025b9'
                        key: {
                            name: 'x_parc_info_attribution'
                            element: 'assigned_on'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '6dadcd2d4f0145b98484f75cc3255624'
                        key: {
                            sys_ui_section: {
                                id: '10dd8248dae84760ae5c6a0e56a18690'
                                key: {
                                    name: 'x_parc_info_materiel'
                                    caption: 'Matériel'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'assigned_on'
                            position: '8'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '6fac174ce28b41efbc292fe7e0bd1c71'
                        key: {
                            name: 'x_parc_info_attribution'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '70997064d351432ab9547f708c7bc94a'
                        key: {
                            name: 'x_parc_info_materiel'
                            element: 'purchase_date'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '734257d3db174a1eb09710b6dcedde29'
                        key: {
                            name: 'x_parc_info_licence'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '73a2ed57b1eb42d1a683f3d40f2433f7'
                        key: {
                            list_id: {
                                id: 'b6226105c459498ca4d46e73ddf51ac7'
                                key: {
                                    name: 'x_parc_info_materiel'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'number'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '7b9eff70de7f4f22a8517d05fbe44b0e'
                        key: {
                            sys_ui_section: {
                                id: 'f3d7724844ed4ffdb41f205c3d95bc03'
                                key: {
                                    name: 'x_parc_info_licence'
                                    caption: 'Licence'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'used_seats'
                            position: '6'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '7ced5baba341427f9f61b36195ea17a1'
                        key: {
                            sys_ui_section: {
                                id: '41ce6fd937db4605a4f783ad9bb08db7'
                                key: {
                                    name: 'x_parc_info_materiel'
                                    caption: 'Achat et garantie'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.begin_split'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '807a4bd097c341e6970c80173c04570a'
                        key: {
                            name: 'x_parc_info_attribution'
                            element: 'assigned_to'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '8877ced4f6e6434eb106ae33dd458b4e'
                        key: {
                            sys_security_acl: '66cd28706e54492a9e35842280dcdd9f'
                            sys_user_role: {
                                id: '5c8c653afd1f4557b46077e5da9d472b'
                                key: {
                                    name: 'x_parc_info.manager'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '8a0855fda8534b24a3657ba80cd36eda'
                        key: {
                            sys_ui_section: {
                                id: '10dd8248dae84760ae5c6a0e56a18690'
                                key: {
                                    name: 'x_parc_info_materiel'
                                    caption: 'Matériel'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'status'
                            position: '6'
                        }
                    },
                    {
                        table: 'sys_ui_form'
                        id: '8d4963a231604777b0cff487403b4a9b'
                        key: {
                            name: 'x_parc_info_materiel'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '8d4b24c2f0a24e9498954c86ce20a958'
                        key: {
                            name: 'x_parc_info_licence'
                            element: 'total_seats'
                        }
                    },
                    {
                        table: 'item_option_new'
                        id: '8f608973e09e4a55bb52f3a7f92bf241'
                        key: {
                            cat_item: '1d9d821568684afca2d49abddb0c2782'
                            variable_set: 'NULL'
                            name: 'justification'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '90d215ead1e14271a05fd3a92e00f6c1'
                        key: {
                            name: 'x_parc_info_licence'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '9aeda634fb72464ba9145971e600934f'
                        key: {
                            sys_ui_section: {
                                id: 'f3d7724844ed4ffdb41f205c3d95bc03'
                                key: {
                                    name: 'x_parc_info_licence'
                                    caption: 'Licence'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.begin_split'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '9b09c085a413430ab233e54b4e950673'
                        key: {
                            list_id: {
                                id: 'b9c44f2b6ffc467f8a3afd3d24b363e7'
                                key: {
                                    name: 'x_parc_info_attribution'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'assigned_to'
                        }
                    },
                    {
                        table: 'par_dashboard_visibility'
                        id: '9c06e6c3c7344bd391eedd5f26367a5f'
                        key: {
                            dashboard: 'd213f32cf0a1412595b3c36ebabc6861'
                            experience: '08c73d60537101100834ddeeff7b1287'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '9c4c730fa22b4434b86bac5e59692c53'
                        key: {
                            name: 'x_parc_info_licence'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '9ed20248eb3a44968f181f05707c2da9'
                        key: {
                            sys_ui_section: {
                                id: '10dd8248dae84760ae5c6a0e56a18690'
                                key: {
                                    name: 'x_parc_info_materiel'
                                    caption: 'Matériel'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'serial_number'
                            position: '4'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'a3bfbbc3b6934609a1d527eac1795713'
                        key: {
                            name: 'x_parc_info_materiel'
                            element: 'warranty_end'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'ac5dc336f281498bbd35df64b2e8e13a'
                        key: {
                            name: 'x_parc_info_licence'
                            element: 'used_seats'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'ac5ddc14097c499e85fd0bc1843a2bfd'
                        key: {
                            name: 'x_parc_info_materiel'
                            element: 'type'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'aed4eb9a68544bd284e282c1a4611043'
                        key: {
                            list_id: {
                                id: '191f31bf545d4f33a1a5bf5cd22c8ece'
                                key: {
                                    name: 'x_parc_info_licence'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'vendor'
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: 'aee2609b223b4adc86c2e7822f5f8cc2'
                        key: {
                            sys_ui_form: {
                                id: '62a099fa2b244aeb8cd96bcbe0dc9707'
                                key: {
                                    name: 'x_parc_info_attribution'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: 'bb08c818664846d398c1689e30ff19df'
                                key: {
                                    name: 'x_parc_info_attribution'
                                    caption: 'Attribution de licence'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'b0d14d79e93d4aefaab504d4cb0311c6'
                        key: {
                            sys_ui_section: {
                                id: '10dd8248dae84760ae5c6a0e56a18690'
                                key: {
                                    name: 'x_parc_info_materiel'
                                    caption: 'Matériel'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.split'
                            position: '5'
                        }
                    },
                    {
                        table: 'sys_ui_policy_action'
                        id: 'b2a5b17f605f47b2bd9dd9c26d761a6f'
                        key: {
                            ui_policy: {
                                id: 'f2b8a3f8b9b940e4ad48a7e5711ac129'
                                key: {
                                    table: 'x_parc_info_materiel'
                                    short_description: 'Parc - Matériel retiré en lecture seule'
                                }
                            }
                            field: 'serial_number'
                        }
                    },
                    {
                        table: 'sys_ui_list'
                        id: 'b6226105c459498ca4d46e73ddf51ac7'
                        key: {
                            name: 'x_parc_info_materiel'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                            element: 'NULL'
                            relationship: 'NULL'
                            parent: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_list'
                        id: 'b9c44f2b6ffc467f8a3afd3d24b363e7'
                        key: {
                            name: 'x_parc_info_attribution'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                            element: 'NULL'
                            relationship: 'NULL'
                            parent: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: 'bb08c818664846d398c1689e30ff19df'
                        key: {
                            name: 'x_parc_info_attribution'
                            caption: 'Attribution de licence'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sc_cat_item_catalog'
                        id: 'bb6a49d7f1b9431bb73033f43f0fe6e1'
                        key: {
                            sc_cat_item: '1d9d821568684afca2d49abddb0c2782'
                            sc_catalog: 'e0d08b13c3330100c8b837659bba8fb4'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'bbcd0f06bc68448d9a576bcd19946167'
                        key: {
                            sys_ui_section: {
                                id: '41ce6fd937db4605a4f783ad9bb08db7'
                                key: {
                                    name: 'x_parc_info_materiel'
                                    caption: 'Achat et garantie'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'warranty_end'
                            position: '3'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'bc7f1012f76d4d3f92bcfe67fb577511'
                        key: {
                            list_id: {
                                id: 'b6226105c459498ca4d46e73ddf51ac7'
                                key: {
                                    name: 'x_parc_info_materiel'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'warranty_end'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'bcf1b67f5da746e48c264c6ab031a194'
                        key: {
                            name: 'x_parc_info_materiel'
                            element: 'name'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'be40221c062a4e08853c6c4040c0f07a'
                        key: {
                            name: 'x_parc_info_attribution'
                            element: 'licence'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'beee3acd6d564cb2a36a73198b1a819e'
                        key: {
                            sys_ui_section: {
                                id: '41ce6fd937db4605a4f783ad9bb08db7'
                                key: {
                                    name: 'x_parc_info_materiel'
                                    caption: 'Achat et garantie'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.split'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'bf7695d940d2488d9f856ce5fb3500cd'
                        key: {
                            name: 'x_parc_info_materiel'
                            element: 'type'
                            value: 'desktop'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: 'bfc74d0e1a094f44a9311f0f6a038bfe'
                        key: {
                            name: 'x_parc_info_licence'
                            caption: 'Utilisateurs de la licence'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'c10be3647757493fb2224d6e6e8a2744'
                        key: {
                            name: 'x_parc_info_materiel'
                            element: 'name'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'c19a762bc48944999934a03ddf021447'
                        key: {
                            list_id: {
                                id: 'b6226105c459498ca4d46e73ddf51ac7'
                                key: {
                                    name: 'x_parc_info_materiel'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'serial_number'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'c33f35633af84e339615a96e7a7bc481'
                        key: {
                            list_id: {
                                id: 'b6226105c459498ca4d46e73ddf51ac7'
                                key: {
                                    name: 'x_parc_info_materiel'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'assigned_to'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'c76df74d8a464c0fa56737dadb2b5098'
                        key: {
                            name: 'x_parc_info_attribution'
                            element: 'assigned_on'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: 'caff610f85df48d2aa9760cf72f38a5a'
                        key: {
                            name: 'x_parc_info_materiel'
                            element: 'type'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'cd54e41a9c0d4c96820abfb81eaf7aee'
                        key: {
                            list_id: {
                                id: 'b9c44f2b6ffc467f8a3afd3d24b363e7'
                                key: {
                                    name: 'x_parc_info_attribution'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'assigned_on'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'cd73ccf121b94fedb2d716ea7184f8b5'
                        key: {
                            name: 'x_parc_info_attribution'
                            element: 'assigned_to'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'cdaef012e35048699a73437725e598bd'
                        key: {
                            sys_ui_section: {
                                id: 'f3d7724844ed4ffdb41f205c3d95bc03'
                                key: {
                                    name: 'x_parc_info_licence'
                                    caption: 'Licence'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '7'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: 'cdbe27643a744328befe525d40dfb6f2'
                        key: {
                            name: 'x_parc_info.user'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'ce8aad780fb14ac897b7ffeca961ec0a'
                        key: {
                            name: 'x_parc_info_materiel'
                            element: 'serial_number'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'cfae40f932254908b0c13f59b807100d'
                        key: {
                            sys_security_acl: '3619d242d33c4ddfb7bb309bede24578'
                            sys_user_role: {
                                id: '5c8c653afd1f4557b46077e5da9d472b'
                                key: {
                                    name: 'x_parc_info.manager'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'cfee7490653a4a1b91fe9f6cb2d8cdff'
                        key: {
                            sys_security_acl: '9a8572918f7b4f3fa670a2d7d18926a8'
                            sys_user_role: {
                                id: '5c8c653afd1f4557b46077e5da9d472b'
                                key: {
                                    name: 'x_parc_info.manager'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'd01eb93b280f403492977f6fcad6662b'
                        key: {
                            list_id: {
                                id: 'b6226105c459498ca4d46e73ddf51ac7'
                                key: {
                                    name: 'x_parc_info_materiel'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'status'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'd16bd43fa23d4dbea085957026540e62'
                        key: {
                            name: 'x_parc_info_materiel'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'd1d18bd3b1ac46538434654e4eea7b13'
                        key: {
                            name: 'x_parc_info_materiel'
                            element: 'type'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'd5c0b06df61f4cfcbe38fa90aa913dcb'
                        key: {
                            name: 'x_parc_info_materiel'
                            element: 'number'
                            language: 'en'
                        }
                    },
                    {
                        table: 'question_choice'
                        id: 'd74886f1069d48498d18e5621e8978cd'
                        key: {
                            question: {
                                id: '6a7d1f50a149491ab28612887016ec72'
                                key: {
                                    cat_item: '1d9d821568684afca2d49abddb0c2782'
                                    variable_set: 'NULL'
                                    name: 'type_materiel'
                                }
                            }
                            value: 'laptop'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: 'd87c48351e29441fabc519b42dcbe20b'
                        key: {
                            name: 'x_parc_info_materiel'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'd9edf76e114648329a2c076d0443a25d'
                        key: {
                            sys_ui_section: {
                                id: 'bfc74d0e1a094f44a9311f0f6a038bfe'
                                key: {
                                    name: 'x_parc_info_licence'
                                    caption: 'Utilisateurs de la licence'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '12M.x_parc_info_licence.x_parc_info_attribution.licence'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'db30678a93794f1694148309397290c3'
                        key: {
                            name: 'x_parc_info_licence'
                            element: 'name'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'dc11b4ff4da249d6810ccdcd7b759c3b'
                        key: {
                            sys_ui_section: {
                                id: '41ce6fd937db4605a4f783ad9bb08db7'
                                key: {
                                    name: 'x_parc_info_materiel'
                                    caption: 'Achat et garantie'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '4'
                        }
                    },
                    {
                        table: 'sys_ui_policy'
                        id: 'de726218ec0b46789c71e8c7805643ff'
                        key: {
                            table: 'x_parc_info_materiel'
                            short_description: 'Parc - Utilisateur obligatoire si le matériel est attribué'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'dec203b169df4e7c9186925941c37b12'
                        key: {
                            name: 'x_parc_info_materiel'
                            element: 'notes'
                        }
                    },
                    {
                        table: 'sys_ui_policy_action'
                        id: 'e11f40c80551472fa3446443a5d09cd6'
                        key: {
                            ui_policy: {
                                id: 'f2b8a3f8b9b940e4ad48a7e5711ac129'
                                key: {
                                    table: 'x_parc_info_materiel'
                                    short_description: 'Parc - Matériel retiré en lecture seule'
                                }
                            }
                            field: 'assigned_to'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'e1317cd7a0324a28ad710dd072a630da'
                        key: {
                            name: 'x_parc_info_materiel'
                            element: 'type'
                            value: 'monitor'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'e5445abdb2b14b18b65740dd36e94bac'
                        key: {
                            name: 'x_parc_info_attribution'
                            element: 'licence'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: 'e61786074c2b4a828c2adad4f0088821'
                        key: {
                            name: 'x_parc_info_attribution'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'e89fcebb95d446e7b82282fc6ed7bb11'
                        key: {
                            sys_ui_section: {
                                id: 'f3d7724844ed4ffdb41f205c3d95bc03'
                                key: {
                                    name: 'x_parc_info_licence'
                                    caption: 'Licence'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'name'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'edc0d504ce35454faaa9cedb28c4f73e'
                        key: {
                            sys_security_acl: '752f1785976b49a8a33fbdcd93e90e59'
                            sys_user_role: {
                                id: '5c8c653afd1f4557b46077e5da9d472b'
                                key: {
                                    name: 'x_parc_info.manager'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'edfe1c7ae03e49f498f5fbf166f5e6f8'
                        key: {
                            sys_ui_section: {
                                id: 'f3d7724844ed4ffdb41f205c3d95bc03'
                                key: {
                                    name: 'x_parc_info_licence'
                                    caption: 'Licence'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'expiration_date'
                            position: '3'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'ee6abeb3eaae4c14914b22f6291dd64c'
                        key: {
                            name: 'x_parc_info_licence'
                            element: 'expiration_date'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'f11b1a840fb149ee824b5b7e068d8d37'
                        key: {
                            name: 'x_parc_info_materiel'
                            element: 'status'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'f12ef777c2964c5f902105b08f0b5384'
                        key: {
                            list_id: {
                                id: 'b6226105c459498ca4d46e73ddf51ac7'
                                key: {
                                    name: 'x_parc_info_materiel'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'name'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'f1b95fdc30d945c7afb0aad63458539f'
                        key: {
                            name: 'x_parc_info_materiel'
                            element: 'status'
                            value: 'in_repair'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_policy'
                        id: 'f2b8a3f8b9b940e4ad48a7e5711ac129'
                        key: {
                            table: 'x_parc_info_materiel'
                            short_description: 'Parc - Matériel retiré en lecture seule'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: 'f3d7724844ed4ffdb41f205c3d95bc03'
                        key: {
                            name: 'x_parc_info_licence'
                            caption: 'Licence'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'f4fe858f810e40bcb03cdefa8ccded56'
                        key: {
                            sys_ui_section: {
                                id: 'bb08c818664846d398c1689e30ff19df'
                                key: {
                                    name: 'x_parc_info_attribution'
                                    caption: 'Attribution de licence'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'assigned_to'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'f69dfdc3266f4807b65191e663cafbe5'
                        key: {
                            sys_security_acl: 'a8172f1d855e4e02bfd5316fd17df96c'
                            sys_user_role: {
                                id: '5c8c653afd1f4557b46077e5da9d472b'
                                key: {
                                    name: 'x_parc_info.manager'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'f6e189de48084470908b76078fa7a39a'
                        key: {
                            sys_security_acl: 'dd376d6533fd45cf8dc6c4d5ace2f00e'
                            sys_user_role: {
                                id: 'cdbe27643a744328befe525d40dfb6f2'
                                key: {
                                    name: 'x_parc_info.user'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'f8314339089b4d09a1587cfe3f654891'
                        key: {
                            name: 'x_parc_info_materiel'
                            element: 'type'
                            value: 'laptop'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'f9c9bf97c23a48cead02497392f0bd37'
                        key: {
                            sys_ui_section: {
                                id: '10dd8248dae84760ae5c6a0e56a18690'
                                key: {
                                    name: 'x_parc_info_materiel'
                                    caption: 'Matériel'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '9'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'fc7a943dc35942dbad9d5a696ad47d2a'
                        key: {
                            name: 'x_parc_info_materiel'
                            element: 'serial_number'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'fd72b9b4dc8946adb4825e308587c975'
                        key: {
                            sys_ui_section: {
                                id: '10dd8248dae84760ae5c6a0e56a18690'
                                key: {
                                    name: 'x_parc_info_materiel'
                                    caption: 'Matériel'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'assigned_to'
                            position: '7'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'fe7ea5b30a324af0b19cbb7ecee2cc2a'
                        key: {
                            list_id: {
                                id: '191f31bf545d4f33a1a5bf5cd22c8ece'
                                key: {
                                    name: 'x_parc_info_licence'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'name'
                        }
                    },
                ]
            }
        }
    }
}
