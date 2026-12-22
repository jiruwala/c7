sap.ui.jsfragment("bin.forms.rp.slscol", {
    createContent: function (oController) {
        var that = this;
        this.oController = oController;
        this.view = oController.getView();
        this.qryStr = "";
        // this.joApp = new sap.m.SplitApp({mode: sap.m.SplitAppMode.HideMode,});
        // this.joApp2 = new sap.m.App();
        this.timeInLong = (new Date()).getTime();
        this.helperFunc.init(this);
        this.bk = new sap.m.Button({
            icon: "sap-icon://nav-back",
            press: function () {
                that.joApp.backFunction();
            }
        });

        this.jp = this.createView();

        this.loadData();
        this.jp.onWndClose = function () {
            sap.m.MessageToast.show("Closing the report !");
            that.frm.helperFunctions.destoryRV();
        };
        return this.jp;
    },
    createView: function () {
        var that = this;
        var view = this.view;
        var sett = sap.ui.getCore().getModel("settings").getData();
        var that2 = this;
        var thatForm = this;
        var view = this.view;
        var fullSpan = "XL8 L8 M8 S12";
        var colSpan = "XL2 L2 M2 S12";
        var sumSpan = "XL2 L2 M2 S12";
        var cmdLink = function (obj, rowno, colno, lctb, frm) {
            // var mdl = frm.objs["CAGE1@qry2"].obj.getControl().getModel();
            // var rr = frm.objs["CAGE1@qry2"].obj.getControl().getRows().indexOf(obj.getParent());
            // var cont = frm.objs["CAGE1@qry2"].obj.getControl().getContextByIndex(rr);
            // var rowid = mdl.getProperty("_rowid", cont);
            // var ac = Util.nvl(lctb.getFieldValue(rowid, "ACCNO"), "");
            // var ac = frm.objs["CAGE1@qry2"].obj.getControl().getRows()[rr].getCells()[0].getText();

            // var mnu = new sap.m.Menu();
            // mnu.removeAllItems();

            // mnu.addItem(new sap.m.MenuItem({
            //     text: "SOA A/c -" + ac,
            //     customData: { key: ac },
            //     press: function () {
            //         var accno = this.getCustomData()[0].getKey();
            //         UtilGen.execCmd("testRep5 formType=dialog formSize=100%,80% repno=1 para_PARAFORM=false para_EXEC_REP=true fromacc=" + accno + " toacc=" + accno + " fromdate=@01/01/2020", UtilGen.DBView, obj, UtilGen.DBView.newPage);
            //     }
            // }));
            // mnu.addItem(new sap.m.MenuItem({
            //     text: "View A/c -" + ac,
            //     customData: { key: ac },
            //     press: function () {
            //         var accno = this.getCustomData()[0].getKey();
            //         UtilGen.execCmd("bin.forms.gl.masterAc formType=dialog formSize=650px,300px status=view accno=" + accno, UtilGen.DBView, obj, UtilGen.DBView.newPage);
            //     }
            // }));
            // mnu.openBy(obj);

        }
        // UtilGen.clearPage(this.mainPage);
        this.o1 = {};
        var fe = [];

        var sc = new sap.m.ScrollContainer();

        var js = {
            title: Util.getLangText("titSalesManAna"),
            title2: "",
            show_para_pop: false,
            reports: [
                {
                    code: "SLSMN1",
                    name: Util.getLangText("titSalesManAna"),
                    descr: Util.getLangText("titSalesManAna"),
                    paraColSpan: undefined,
                    hideAllPara: false,
                    paraLabels: undefined,
                    showSQLWhereClause: true,
                    showFilterCols: true,
                    showDispCols: true,
                    printCSS: "print2.css",
                    onSubTitHTML: function () {
                        var tbstr = Util.getLangText("titSalesManAna");
                        var ht = "<div class='reportTitle'>" + tbstr + "</div > ";
                        return ht;

                    },
                    showCustomPara: function (vbPara, rep) {

                    },
                    mainParaContainerSetting: ReportView.getDefaultParaFormCSS(),
                    rep: {
                        parameters: thatForm.helperFunc.getParas(),
                        print_templates: [
                        ],
                        canvas: [],
                        db: [
                            {
                                type: "query",
                                name: "qry2",
                                showType: FormView.QueryShowType.FORM,
                                disp_class: "reportTable2",
                                dispRecords: { "S": 10, "M": 16, "L": 20 },
                                execOnShow: false,
                                dml: "",
                                parent: "",
                                levelCol: "",
                                code: "",
                                title: "",
                                isMaster: false,
                                showToolbar: true,
                                masterToolbarInMain: false,
                                filterCols: ["COL1", "COL2"],
                                canvasType: ReportView.CanvasType.SCROLLCONTAINER,
                                onRowRender: function (qv, dispRow, rowno, currentRowContext, startCell, endCell) {
                                    // var oModel = this.getControl().getModel();
                                    // var bal = parseFloat(oModel.getProperty("BALANCE", currentRowContext));
                                    // if (bal >= 0)
                                    //     qv.getControl().getRows()[dispRow].getCells()[3].$().css("color", "green");
                                    // else
                                    //     qv.getControl().getRows()[dispRow].getCells()[3].$().css("color", "red");


                                },
                                bat7CustomAddQry: function (qryObj, ps) {

                                },
                                fields: {
                                    accno: {
                                        colname: "accno",
                                        data_type: FormView.DataType.String,
                                        class_name: FormView.ClassTypes.SCROLLCONTAINER,
                                        title: '',
                                        title2: "",
                                        parentTitle: "",
                                        parentSpan: 1,
                                        display_width: "",
                                        display_align: "ALIGN_RIGHT",
                                        display_style: "",
                                        display_format: "",
                                        default_value: "",
                                        other_settings: { vertical: true },
                                        onPrintField: function () {
                                            return thatForm.qr.getContent();
                                        },
                                        afterAddOBject: function () {
                                            thatForm.qr = new sap.ui.core.HTML({}).addStyleClass("sapUiSmallMargin");
                                            var vb = new sap.m.ScrollContainer({ vertical: true, width: "1500px", height: "auto", content: [thatForm.qr] }).addStyleClass("sapUiSmallMargin");
                                            this.obj.addContent(vb);
                                            this.obj.addContent(new sap.m.VBox({ height: "100px" }));

                                        },
                                        bat7OnSetFieldAddQry: function (qryObj, ps) {

                                            return thatForm.helperFunc.addQry1(qryObj, ps);
                                        },
                                        bat7OnSetFieldGetData: function (qryObj) {
                                            thatForm.helperFunc.getQry1(qryObj);
                                            if (qryObj.rep.hideMainMenu)
                                                UtilGen.DBView.autoShowHideMenu(!qryObj.rep.hideMainMenu, thatForm.jp);

                                        }
                                    },
                                }
                            }
                        ]
                    }
                }
            ]
        };

        this.frm = new ReportView(this.mainPage);
        this.frm.parasAsLabels = true;
        return this.frm.createViewMain(this, js);

    }
    ,
    loadData: function () {
    },
    helperFunc: {
        init: function (thatForm) {
            this.thatForm = thatForm;
        },
        getParas: function (repCode) {
            var sett = sap.ui.getCore().getModel("settings").getData();
            var that2 = this.thatForm;
            var thatForm = this.thatForm;
            var view = this.thatForm.view;
            var colSpan = "XL2 L2 M2 S12";
            var sumSpan = "XL2 L2 M2 S12";

            var para = {
                fromdate: {
                    colname: "fromdate",
                    data_type: FormView.DataType.Date,
                    class_name: FormView.ClassTypes.DATEFIELD,
                    title: '{\"text\":\"fromDate\",\"width\":\"15%\","textAlign":"End","styleClass":""}',
                    title2: "",
                    display_width: colSpan,
                    display_align: "ALIGN_RIGHT",
                    display_style: "",
                    display_format: "",
                    default_value: "$FIRSTDATEOFMONTH",
                    other_settings: { width: "35%" },
                    list: undefined,
                    edit_allowed: true,
                    insert_allowed: true,
                    require: true,
                    dispInPara: true,
                },
                todate: {
                    colname: "todate",
                    data_type: FormView.DataType.Date,
                    class_name: FormView.ClassTypes.DATEFIELD,
                    title: '@{\"text\":\"toDate\",\"width\":\"15%\","textAlign":"End"}',
                    title2: "",
                    display_width: colSpan,
                    display_align: "ALIGN_RIGHT",
                    display_style: "",
                    display_format: "",
                    default_value: "$TODAY",
                    other_settings: { width: "35%" },
                    list: undefined,
                    edit_allowed: true,
                    insert_allowed: true,
                    require: true,
                    dispInPara: true,
                },
                fromsales: {
                    colname: "fromsales",
                    data_type: FormView.DataType.Number,
                    class_name: FormView.ClassTypes.TEXTFIELD,
                    title: '{\"text\":\"From No\",\"width\":\"15%\","textAlign":"End","styleClass":""}',
                    title2: "",
                    display_width: colSpan,
                    display_align: "ALIGN_RIGHT",
                    display_style: "",
                    display_format: "",
                    default_value: "0",
                    other_settings: { width: "35%" },
                    list: undefined,
                    edit_allowed: true,
                    insert_allowed: true,
                    require: true,
                    dispInPara: true,
                },
                tosales: {
                    colname: "tosales",
                    data_type: FormView.DataType.Number,
                    class_name: FormView.ClassTypes.TEXTFIELD,
                    title: '{\"text\":\"To No\",\"width\":\"15%\","textAlign":"End","styleClass":""}',
                    title2: "",
                    display_width: colSpan,
                    display_align: "ALIGN_RIGHT",
                    display_style: "",
                    display_format: "",
                    default_value: "99999",
                    other_settings: { width: "35%" },
                    list: undefined,
                    edit_allowed: true,
                    insert_allowed: true,
                    require: true,
                    dispInPara: true,
                },

                inclUnpost: {
                    colname: "inclUnpost",
                    data_type: FormView.DataType.String,
                    class_name: FormView.ClassTypes.CHECKBOX,
                    title: '{\"text\":\"paraInclUnpost\",\"width\":\"15%\","textAlign":"End","styleClass":""}',
                    title2: "",
                    display_width: colSpan,
                    display_align: "ALIGN_LEFT",
                    display_style: "",
                    display_format: "",
                    default_value: "Y",
                    other_settings: { selected: true, width: "20%", trueValues: ["Y", "N"] },
                    edit_allowed: true,
                    insert_allowed: true,
                    require: false,
                    dispInPara: true,
                    trueValues: ["Y", "N"]
                },
                inclCusts: {
                    colname: "inclCusts",
                    data_type: FormView.DataType.String,
                    class_name: FormView.ClassTypes.CHECKBOX,
                    title: '{\"text\":\"paraInclCusts\",\"width\":\"15%\","textAlign":"End","styleClass":""}',
                    title2: "",
                    display_width: colSpan,
                    display_align: "ALIGN_LEFT",
                    display_style: "",
                    display_format: "",
                    default_value: "N",
                    other_settings: { selected: false, width: "20%", trueValues: ["Y", "N"] },
                    edit_allowed: true,
                    insert_allowed: true,
                    require: false,
                    dispInPara: true,
                    trueValues: ["Y", "N"]
                },
            };
            return para;
        },
        addQry1: function (qryObj, ps) {
            var thatForm = this.thatForm;
            var ret = true;
            // var sq =
            //     "begin " +
            //     "  commit; " +
            //     "end;";
            // sq = thatForm.frm.parseString(sq);
            // Util.doAjaxJson("sqlmetadata?", {
            //     sql: sq,
            //     ret: "NONE",
            //     data: null
            // }, false).done(function (data) {
            // });
            var fromdt = thatForm.frm.getFieldValue("parameter.fromdate");
            var todt = thatForm.frm.getFieldValue("parameter.todate");
            var iu = thatForm.frm.getFieldValue("parameter.inclUnpost");
            var ics = thatForm.frm.getFieldValue("parameter.inclCusts");
            // sql to add un sold delivereis sales persons from c_ycust
            var sqNotInv = " select  '' PARENTACC," +
                " 1 LEVELNO," +
                " 0 CHILDCOUNT,   y.salesp||'' slsmn,sp.name ," +
                " nvl(sum(tqty),0) pkqty,nvl(sum(sale_price*tqty),0) sal_amt,0 coll_amt,0 avsales from c_ycust y, c_order1 o ,salesp sp " +
                " where o.ord_code=9 and o.saleinv is null and o.ord_ref=y.code and sp.no=y.salesp " +
                " and o.ord_date>=:parameter.fromdate " +
                " and o.ord_date<=:parameter.todate " +
                " and y.salesp not in (select distinct x.salesp from pur1 px,c_ycust x " +
                " where x.code=px.c_cus_no and px.invoice_code=21 and invoice_date>=:parameter.fromdate  " +
                " and invoice_date<=:parameter.todate )" +
                " group by y.salesp||'',sp.name ";

            var sq = "SELECT '' PARENTACC ,1 LEVELNO , 0 CHILDCOUNT, nvl(j.SLSMN||'','-1') slsmn,nvl(SLSMN_NAME,'-') slsmn_name," +
                " sum(allqty/pack) " + (iu == "Y" ? "+ nvl((dlvqty),0) " : "") + " pkqty , " +
                " SUM(((PRICE+ADD_AMT_GROSS)/PACK)*(QTYOUT-QTYIN)) " +
                (iu == "Y" ? "+ nvl((dlvamt),0) " : "") +
                " SAL_AMT," +
                " NVL ( (col.amt), 0) COLL_AMT,0 avgsales FROM JOINED_PUR j, ( " +
                " SELECT c_ycust.salesp slsmn,nvl(sum(credit),0) amt from acc_transaction_up,c_ycust " +
                " where vou_code=2 and c_ycust.code=acc_transaction_up.cust_code  " +
                " and vou_date>=:parameter.fromdate " +
                " and vou_date<=:parameter.todate" +
                " and salesp>=:parameter.fromsales and salesp<=:parameter.tosales " +
                " group by c_ycust.salesp) col , " +
                (iu == "Y" ? " (select y.salesp dlvslsmn ,sum(tqty) dlvqty,sum(sale_price*tqty) dlvamt " +
                    " from c_order1 o,c_ycust y where saleinv is null and o.ord_code=9 and y.code=o.ord_ref " +
                    " and o.ord_date>=:parameter.fromdate and o.ord_date<=:parameter.todate " +
                    " and y.salesp>=:parameter.fromsales and y.salesp<=:parameter.tosales " +
                    " group by y.salesp ) " : " (select -1 dlvslsmn ,0 dlvqty,0 dlvamt from dual )") + " dlvqr " +
                " WHERE j.INVOICE_CODE=21 " +
                " and j.slsmn=col.slsmn(+) " +
                " and j.slsmn=dlvqr.dlvslsmn(+) " +
                " and j.invoice_date>=:parameter.fromdate and " +
                " j.invoice_date<=:parameter.todate " +
                " and j.slsmn>=:parameter.fromsales and j.slsmn<=:parameter.tosales " +
                " GROUP BY nvl(j.SLSMN||'','-1'),nvl(j.SLSMN_NAME,'-'),NVL ( (col.amt), 0) ,nvl(dlvamt,0),nvl(dlvqty,0) " +
                (iu == "Y" ? " union all " + sqNotInv : "");
            if (ics == "Y") {
                sq = sq.replaceAll("0 CHILDCOUNT", "1 CHILDCOUNT");
                var sqNotInv2 = `  SELECT   Y.salesp||'' PARENTACC,
                                        2 LEVELNO,
                                        1 CHILDCOUNT,
                                        y.salesp||'-'||y.CODE||'' slsmn,
                                        sp.name,
                                        NVL (SUM (tqty), 0) pkqty,
                                        NVL (SUM (sale_price * tqty), 0) sal_amt,
                                        0 coll_amt,
                                        0 avsales
                                    FROM   c_ycust y, c_order1 o, salesp sp
                                WHERE       o.ord_code = 9
                                        AND o.saleinv IS NULL
                                        AND o.ord_ref = y.code
                                        AND sp.no = y.salesp
                                        and o.ord_date>=:parameter.fromdate 
                                        and o.ord_date<=:parameter.todate
                                        AND y.salesp NOT IN
                                                    (SELECT   DISTINCT x.salesp
                                                    FROM   pur1 px, c_ycust x
                                                    WHERE   x.code = px.c_cus_no AND px.invoice_code = 21
                                                            and invoice_date>=:parameter.fromdate 
                                                            and invoice_date<=:parameter.todate )
                                GROUP BY   y.salesp||'', sp.name,y.salesp||'-'||y.code,Y.NAME`;
                var sq2 = `SELECT   J.SLSMN||'' PARENTACC,
                                2 LEVELNO,
                                0 CHILDCOUNT,
                                NVL (j.slsmn||'-'||j.C_CUS_NO, '-1') slsmn,
                                NVL (INV_REFNM, '-') slsmn_name,
                                SUM (allqty / pack) + NVL ( (dlvqty), 0) pkqty,
                                SUM ( ( (PRICE + ADD_AMT_GROSS) / PACK) * (QTYOUT - QTYIN))
                                + NVL ( (dlvamt), 0)
                                    SAL_AMT,
                                NVL ( (col.amt), 0) COLL_AMT,
                                0 avgsales
                            FROM   JOINED_PUR j,
                                (  SELECT   c_ycust.CODE slsmn, NVL (SUM (credit), 0) amt
                                        FROM   acc_transaction_up, c_ycust
                                    WHERE       vou_code = 2
                                            AND c_ycust.code = acc_transaction_up.cust_code
                                            and vou_date>=:parameter.fromdate 
                                            and vou_date<=:parameter.todate
                                            and salesp>=:parameter.fromsales and salesp<=:parameter.tosales
                                        GROUP BY   c_ycust.CODE) col,
                                (  SELECT   y.code dlvslsmn,
                                            SUM (tqty) dlvqty,
                                            SUM (sale_price * tqty) dlvamt
                                        FROM   c_order1 o, c_ycust y
                                    WHERE       saleinv IS NULL
                                            AND o.ord_code = 9
                                            AND y.code = o.ord_ref
                                            and o.ord_date>=:parameter.fromdate and o.ord_date<=:parameter.todate 
                                            and y.salesp>=:parameter.fromsales and y.salesp<=:parameter.tosales
                                            GROUP BY   y.code) dlvqr
                        WHERE       j.INVOICE_CODE = 21
                                AND j.C_CUS_NO = col.slsmn(+)
                                AND j.c_cus_no = dlvqr.dlvslsmn(+)
                                        and j.invoice_date>=:parameter.fromdate and
                                        j.invoice_date<=:parameter.todate
                                        and j.slsmn>=:parameter.fromsales and j.slsmn<=:parameter.tosales
                                    GROUP BY   NVL (j.SLSMN||'', '-1'),
                                J.SLSMN||'',
                                j.slsmn||'-'||J.C_CUS_NO,
                                NVL (j.SLSMN_NAME, '-'),
                                INV_REFNM,
                                NVL ( (col.amt), 0),
                                NVL (dlvamt, 0),
                                NVL (dlvqty, 0) `+
                    ((iu == "Y" ? " union all " + sqNotInv2 : ""));
                sq = sq + " union all " + sq2;
            }
            sq += " ORDER BY 4 ";


            sq = thatForm.frm.parseString(sq);
            var pars = Util.nvl(qryObj.rep.parameters, []);

            Util.doAjaxJson("bat7addQry?" + ps, {
                sql: sq,
                ret: "",
                data: "",
                repCode: qryObj.rep.code,
                repNo: qryObj.repNo,
                command: "",
                scheduledAt: "",
                p1: "",
                p2: "",
                qrNo: 1001,
            }, false).done(function (data) {
                if (!data.ret == "SUCCESS") {
                    ret = false;
                }
            });
            return ret;
        },
        getQry1: function (qryObj) {
            var thatForm = this.thatForm;
            var fisc = sap.ui.getCore().getModel("fiscalData").getData();
            var sett = sap.ui.getCore().getModel("settings").getData();
            Util.doAjaxJson("bat7getData", {
                sql: "",
                ret: "",
                data: "",
                repCode: qryObj.rep.code,
                repNo: qryObj.repNo,
                command: "",
                scheduledAt: "",
                p1: "",
                p2: "",
                qrNo: 1001,
            }, false).done(function (dt) {
                var ics = thatForm.frm.getFieldValue("parameter.inclCusts");
                if (dt.ret == "SUCCESS" && thatForm.qr != undefined) {
                    // var dtx = JSON.parse("{" + dt.data + "}").data;  
                    var paras = {
                        mColParent: "PARENTACC",
                        mColCode: "SLSMN",
                        mColName: "SLSMN_NAME",
                        mColLevel: "LEVELNO",
                        mColChild: "CHILDCOUNT"
                    };
                    var ld = new LocalTableData();
                    ld.parseCol("{" + dt.data + "}");
                    // YTD Balance to be hidden in case period from starting of the year
                    ld.getColByName("PARENTACC").mHideCol = true;
                    ld.getColByName("LEVELNO").mHideCol = true;
                    ld.getColByName("CHILDCOUNT").mHideCol = true;

                    ld.getColByName("SLSMN").mTitle = Util.getLangText("txtNo");
                    ld.getColByName("SLSMN").mUIHelper.display_width = "150";

                    ld.getColByName("SLSMN_NAME").mTitle = Util.getLangText("txtSalesPerson");
                    ld.getColByName("SLSMN_NAME").mUIHelper.display_width = "300";

                    ld.getColByName("PKQTY").mUIHelper.display_width = "100";
                    ld.getColByName("PKQTY").mUIHelper.display_align = "ALIGN_CENTER";
                    ld.getColByName("PKQTY").mUIHelper.data_type = "NUMBER";
                    ld.getColByName("PKQTY").mUIHelper.display_format = "QTY_FORMAT";
                    ld.getColByName("PKQTY").mTitle = Util.getLangText("txtSalm3Qty");

                    ld.getColByName("AVGSALES").mUIHelper.display_width = "100";
                    ld.getColByName("AVGSALES").mUIHelper.data_type = "NUMBER";
                    ld.getColByName("AVGSALES").mUIHelper.display_format = "QTY_FORMAT";
                    ld.getColByName("AVGSALES").mTitle = Util.getLangText("txtAvgSalesM3");

                    ld.getColByName("SAL_AMT").mUIHelper.display_width = "150";
                    ld.getColByName("SAL_AMT").mUIHelper.data_type = "NUMBER";
                    ld.getColByName("SAL_AMT").mUIHelper.display_format = "MONEY_FORMAT";
                    ld.getColByName("SAL_AMT").mTitle = Util.getLangText("txtSellAmt") + "\n(" + sett["DEFAULT_CURRENCY"] + ")";
                    ld.getColByName("COLL_AMT").mTitle = Util.getLangText("txtCollAmt") + "\n(" + sett["DEFAULT_CURRENCY"] + ")";
                    ld.getColByName("COLL_AMT").mUIHelper.display_width = "150";
                    ld.getColByName("COLL_AMT").mUIHelper.data_type = "NUMBER";
                    ld.getColByName("COLL_AMT").mUIHelper.display_format = "MONEY_FORMAT";

                    ld.getColByName("COLL_AMT").mSummary = "SUM";
                    ld.getColByName("SAL_AMT").mSummary = "SUM";
                    ld.getColByName("PKQTY").mSummary = "SUM";
                    ld.getColByName("COLL_AMT").mSummary = "SUM";

                    var fntsize = Util.getLangDescrAR("16px", "16px");
                    paras["tableClass"] = "class=\"tbl1\"";
                    paras["styleTableDetails"] = "style='font-size: " + fntsize + ";font-family: Arial;'";
                    paras["styleTableHeader"] = "style='background-color:lightblue;font-family: Arial'";
                    paras["fnOnCellAddClass"] = function (oData, rowno, col) {
                        var st = "";
                        if (((col == "COLL_AMT" || col == "NAME") && oData[rowno]["COLL_AMT"] != null) ||
                            (col == "SAL_AMT" || col == "SAL_AMT") && oData[rowno]["SAL_AMT"] != null)
                            st = "linkLabel";

                        return st;
                    }

                    paras["fnOnCellClick"] = function (oData, rowno, col) {
                        var st = "";
                        if ((col == "COLL_AMT" || col == "COLL_AMT") && oData[rowno]["COLL_AMT"] != null) {
                            var sdf = new simpleDateFormat("MM/dd/yyyy");
                            var fromdt = sdf.format(thatForm.frm.objs["SLSMN1@parameter.fromdate"].obj.getDateValue());
                            var todt = sdf.format(thatForm.frm.objs["SLSMN1@parameter.todate"].obj.getDateValue());
                            if (oData[rowno]["LEVELNO"] == 2) {
                                var custcode = (oData[rowno]["SLSMN"]).split("-")[1];
                                st = "UtilGen.execCmd('bin.forms.rp.coll formType=dialog formSize=100%,100% repno=0 para_PARAFORM=false para_EXEC_REP=true pcust=" + custcode + " fromdate=@" + fromdt + " todate=@" + todt + "', UtilGen.DBView, this, UtilGen.DBView.newPage)";
                            } else
                            st = "UtilGen.execCmd('bin.forms.rp.coll formType=dialog formSize=100%,100% repno=0 para_PARAFORM=false para_EXEC_REP=true slsmn=" + oData[rowno]["SLSMN"] + " fromdate=@" + fromdt + " todate=@" + todt + "', UtilGen.DBView, this, UtilGen.DBView.newPage)";
                        }

                        if ((col == "SAL_AMT" || col == "SAL_AMT") && oData[rowno]["SAL_AMT"] != null) {
                            var sdf = new simpleDateFormat("MM/dd/yyyy");
                            var fromdt = sdf.format(thatForm.frm.objs["SLSMN1@parameter.fromdate"].obj.getDateValue());
                            var todt = sdf.format(thatForm.frm.objs["SLSMN1@parameter.todate"].obj.getDateValue());

                            if (oData[rowno]["LEVELNO"] == 2) {
                                var custcode = (oData[rowno]["SLSMN"]).split("-")[1];
                                st = "UtilGen.execCmd('bin.forms.br.rep.rpBfrInvs formType=dialog formSize=100%,100% repno=0 para_PARAFORM=false para_EXEC_REP=true pcust=" + custcode + " fromdate=@" + fromdt + " todate=@" + todt + "', UtilGen.DBView, this, UtilGen.DBView.newPage)";
                            }
                            else
                                st = "UtilGen.execCmd('bin.forms.br.rep.rpBfrInvs formType=dialog formSize=100%,100% repno=0 para_PARAFORM=false para_EXEC_REP=true slsmn=" + oData[rowno]["SLSMN"] + " fromdate=@" + fromdt + " todate=@" + todt + "', UtilGen.DBView, this, UtilGen.DBView.newPage)";
                        }
                        return st;
                    }

                    paras["fnOnCellAddStyle"] = function (oData, rowno, col) {
                        if (rowno == -1)
                            return "border:groove;";
                        var st = "padding-left:10px;padding-right:10px;height:24px;";
                        paras["hideTotals"] = true;
                        if (ics == "Y") {
                            var st = "padding-left:5px;padding-right:5px;";
                            if (oData[rowno]["CHILDCOUNT"] > 0 && oData[rowno]["PARENTACC"] != "")
                                st += "font-weight:bold;height:30px;vertical-align:bottom;";
                            if (oData[rowno]["SLSMN"] == null && col.endsWith("_AMT"))
                                st += "vertical-align:top;";
                            if (oData[rowno]["SLSMN"] == null && col == "SLSMN_NAME")
                                st += "vertical-align:top;";
                            if (oData[rowno]["ACCNO"] == "-" && col == "SLSMN_NAME")
                                st += "vertical-align:top;";
                            if (oData[rowno]["SLSMN"] == "-" && col.endsWith("_AMT"))
                                st += "vertical-align:top;font-weight:bold;font-size:14px;";
                            if (oData[rowno]["PARENTACC"] == "")
                                st += "font-weight:bold;height:40px;vertical-align:bottom!important;";
                        }
                        if (oData[rowno]["LEVELNO"] == -1)
                            st = "font-weight:bold;border-bottom:groove;background-color:lightgrey;";

                        return st;
                    }
                    paras["fnOnAddTotalRow"] = function (footerNode_fg, mapNode_fg) {
                        // footerNode_fg["YTD_RATE"] = mapNode_fg["YTD_RATE"];      
                        if (ics == "Y") {
                            footerNode_fg["LEVELNO"] = mapNode_fg["LEVELNO"];
                            footerNode_fg["AVGSALES"] = mapNode_fg["AVGSALES"];
                        }
                    };
                    paras["fnOnFooter"] = function (footer) {
                        var dfq1 = new DecimalFormat("#,##0");
                        var pkqty = Util.extractNumber(footer["PKQTY"]);
                        var sl = Util.extractNumber(footer["SAL_AMT"]);
                        if (pkqty > 0 && sl > 0)
                            footer["AVGSALES"] = dfq1.format((sl / pkqty));
                        footer["LEVELNO"] = -1;
                    };
                    paras["showFooter"] = true;

                    ld.parse("{" + dt.data + "}", true);

                    for (var i = 0; i < ld.rows.length; i++)
                        if (ld.getFieldValue(i, "PKQTY") > 0)
                            ld.setFieldValue(i, "AVGSALES",
                                (ld.getFieldValue(i, "SAL_AMT") / ld.getFieldValue(i, "PKQTY")))

                    var str = UtilGen.buildJSONTreeWithTotal(ld, paras);
                    thatForm.qr.setContent(str);
                }
            });
        }

    }
});



